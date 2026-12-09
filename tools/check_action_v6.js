// Offline tactical condition checker. Manually supplied model inputs, no game engine or live data.
// All time intervals are seconds from now. Ink uses zero-GP approximation, no mid-action recovery.
function evaluate(a){
 const valid=x=>Array.isArray(x)&&x.length===2&&x.every(v=>typeof v==="number"&&Number.isFinite(v)&&v>=0)&&x[0]<=x[1];
 const rel=(x,y)=>!valid(x)||!valid(y)?"UNKNOWN":x[1]<y[0]?"BEFORE":x[0]>=y[1]?"NOT_BEFORE":"OVERLAP";
 if(!["EX","SC"].includes(a.weapon)||!Number.isInteger(a.shots)||a.shots<0)throw Error("invalid weapon/shots");
 const cost=(a.weapon==="EX"?11.7:8.6)*a.shots+(a.sensor?45:0);
 const ink=typeof a.ink==="number"&&typeof a.reserve==="number"&&Number.isFinite(a.ink)&&Number.isFinite(a.reserve)&&a.ink>=0&&a.ink<=100&&a.reserve>=0? (a.ink+1e-8>=cost+a.reserve?"ENOUGH":"INSUFFICIENT"):"UNKNOWN";
 const damage=valid(a.damage)&&valid(a.enemyHP)?a.damage[0]>=a.enemyHP[1]?"ENOUGH_IF_HITS":a.damage[1]<a.enemyHP[0]?"INSUFFICIENT":"UNKNOWN":"UNKNOWN";
 const effectTime=valid(a.effectTime)?a.effectTime:null;
 const outcome=a.deadline==null?"NO_DEADLINE":!valid(effectTime)||!valid(a.deadline)?"UNKNOWN":effectTime[1]<=a.deadline[0]?"IN_TIME":effectTime[0]>a.deadline[1]?"TOO_LATE":"OVERLAP";
 const threats=(Array.isArray(a.threats)?a.threats:[]).map(t=>{
   let exposure=a.exposureEnd;
   // A verified neutralization can end exposure to only this threat;
   // a shot already fired, another opponent, or residual SP never disappears automatically.
   if(t.cancelledByEffect===true&&a.effectCertain===true&&effectTime&&valid(exposure))exposure=[Math.min(exposure[0],effectTime[0]),Math.min(exposure[1],effectTime[1])];
   return {id:t.id,relation:rel(exposure,t.time)};
 });
 const safety=a.threatCoverageComplete===true&&valid(a.exposureEnd)&&threats.every(t=>t.relation==="BEFORE")?"WINDOW_CONFIRMED_IN_MODEL":threats.some(t=>t.relation==="NOT_BEFORE")?"THREAT_CAN_ARRIVE_BEFORE_EXIT":"UNKNOWN_OR_OVERLAP";
 let result;
 if(a.feasible===false||ink==="INSUFFICIENT"||(a.purpose==="kill"&&damage==="INSUFFICIENT")||outcome==="TOO_LATE")result="REJECT_FOR_STATED_PURPOSE";
 else if(a.feasible===true&&ink==="ENOUGH"&&a.effectCertain===true&&(a.purpose!=="kill"||damage==="ENOUGH_IF_HITS")&&(outcome==="IN_TIME"||outcome==="NO_DEADLINE")&&safety==="WINDOW_CONFIRMED_IN_MODEL")result="CANDIDATE_IN_MODEL";
 else if(a.critical===true&&a.feasible===true&&ink==="ENOUGH"&&a.effectCertain===true&&(a.purpose!=="kill"||damage==="ENOUGH_IF_HITS")&&outcome==="IN_TIME")result="EMERGENCY_TRADE_CANDIDATE";
 else result="NEED_OBSERVATION_OR_ALTERNATIVE";
 return {result,ink,cost,damage,outcome,safety,threats};
}
const base={
  "weapon": "EX",
  "shots": 2,
  "ink": 70,
  "reserve": 10,
  "sensor": false,
  "purpose": "kill",
  "damage": [
    125,
    125
  ],
  "enemyHP": [
    100,
    100
  ],
  "effectTime": [
    1.4,
    1.5
  ],
  "exposureEnd": [
    1.7,
    1.8
  ],
  "effectCertain": true,
  "feasible": true,
  "threatCoverageComplete": true,
  "threats": [
    {
      "id": "target",
      "time": [
        1.6,
        1.7
      ],
      "cancelledByEffect": true
    }
  ],
  "deadline": null,
  "critical": false
};
const scenarios=[
  [
    "safe_kill",
    {},
    "CANDIDATE_IN_MODEL"
  ],
  [
    "incoming_second_enemy",
    {
      "threats": [
        {
          "id": "target",
          "time": [
            1.6,
            1.7
          ],
          "cancelledByEffect": true
        },
        {
          "id": "other",
          "time": [
            1.2,
            1.3
          ]
        }
      ]
    },
    "NEED_OBSERVATION_OR_ALTERNATIVE"
  ],
  [
    "already_fired_bullet",
    {
      "threats": [
        {
          "id": "projectile",
          "time": [
            1.6,
            1.7
          ],
          "cancelledByEffect": false
        }
      ]
    },
    "NEED_OBSERVATION_OR_ALTERNATIVE"
  ],
  [
    "one_blast_plus_body_not_enough",
    {
      "damage": [
        90,
        90
      ]
    },
    "REJECT_FOR_STATED_PURPOSE"
  ],
  [
    "golden_mesh_no_blast",
    {
      "damage": [
        110,
        110
      ],
      "shots": 2
    },
    "CANDIDATE_IN_MODEL"
  ],
  [
    "SC_low_direct_plus_swirl",
    {
      "weapon": "SC",
      "damage": [
        90,
        90
      ]
    },
    "REJECT_FOR_STATED_PURPOSE"
  ],
  [
    "SC_uncertain_direct_plus_swirl",
    {
      "weapon": "SC",
      "damage": [
        90,
        114
      ]
    },
    "NEED_OBSERVATION_OR_ALTERNATIVE"
  ],
  [
    "sensor_ink_cost",
    {
      "ink": 55,
      "sensor": true
    },
    "REJECT_FOR_STATED_PURPOSE"
  ],
  [
    "unknown_rear_enemy",
    {
      "threatCoverageComplete": false
    },
    "NEED_OBSERVATION_OR_ALTERNATIVE"
  ],
  [
    "unknown_exit_time",
    {
      "exposureEnd": null
    },
    "NEED_OBSERVATION_OR_ALTERNATIVE"
  ],
  [
    "overlap_equal",
    {
      "threats": [
        {
          "id": "target",
          "time": [
            1.5,
            1.7
          ],
          "cancelledByEffect": true
        }
      ]
    },
    "NEED_OBSERVATION_OR_ALTERNATIVE"
  ],
  [
    "emergency_stop",
    {
      "purpose": "stop",
      "critical": true,
      "shots": 1,
      "deadline": [
        0.7,
        0.9
      ],
      "effectTime": [
        0.4,
        0.6
      ],
      "threats": [
        {
          "id": "other",
          "time": [
            0.3,
            0.4
          ]
        }
      ]
    },
    "EMERGENCY_TRADE_CANDIDATE"
  ],
  [
    "emergency_too_late",
    {
      "purpose": "stop",
      "critical": true,
      "deadline": [
        0.4,
        0.6
      ]
    },
    "REJECT_FOR_STATED_PURPOSE"
  ],
  [
    "hit_not_stop",
    {
      "purpose": "stop",
      "critical": true,
      "deadline": [
        2,
        2
      ],
      "effectCertain": false
    },
    "NEED_OBSERVATION_OR_ALTERNATIVE"
  ],
  [
    "blocked_route",
    {
      "feasible": false
    },
    "REJECT_FOR_STATED_PURPOSE"
  ],
  [
    "no_threat_but_unknown_ink",
    {
      "ink": null
    },
    "NEED_OBSERVATION_OR_ALTERNATIVE"
  ],
  [
    "no_threat_with_complete_observation",
    {
      "threats": []
    },
    "CANDIDATE_IN_MODEL"
  ],
  [
    "objective_deadline_overlap",
    {
      "purpose": "stop",
      "deadline": [
        1.3,
        1.6
      ]
    },
    "NEED_OBSERVATION_OR_ALTERNATIVE"
  ]
];
if(typeof module!=="undefined")module.exports={evaluate};
if(typeof require!=="undefined"&&require.main===module){for(const [name,override,expected] of scenarios){const actual=evaluate({...base,...override}).result;if(actual!==expected)throw Error(name+": "+actual+" != "+expected);console.log(name+": PASS");}console.log(scenarios.length+" model tests passed");}
