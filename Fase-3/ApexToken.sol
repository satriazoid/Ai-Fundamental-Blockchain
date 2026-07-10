pragma solidity ^0.8.20;



import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";

contract ApexToken is ERC20 {
    constructor() ERC20("Apex Token", "APEX") {
        _mint(msg.sender, 1_000_000 * 10 ** decimals());
    }


    function mint(uint256 jumlah) external {
        _mint(msg.sender, jumlah);
    }
}