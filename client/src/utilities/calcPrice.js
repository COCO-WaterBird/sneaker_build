export const priceMap = {
  shoe_type: {
    'Low Top': 60,
    'High Top': 80,
    'Slip-On': 55
  },
  upper_color: {
    Black: 0,
    White: 0,
    Red: 5,
    Blue: 5
  },
  material: {
    Canvas: 0,
    Leather: 30,
    Suede: 25
  },
  sole_type: {
    Standard: 0,
    Platform: 20,
    Sport: 15
  },
  addon: {
    None: 0,
    'LED Lights': 35,
    'Custom Laces': 10
  }
}

export const calculateTotalPrice = (item) => {
  return (
    priceMap.shoe_type[item.shoe_type] +
    priceMap.upper_color[item.upper_color] +
    priceMap.material[item.material] +
    priceMap.sole_type[item.sole_type] +
    priceMap.addon[item.addon]
  )
}
