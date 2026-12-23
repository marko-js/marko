// template.marko
const $template = "<button>toggle</button><!><!>";
const $walks = " b%c";
const $if_content__$pattern_address_street = /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => _text($scope["#text/0"], $scope._.$pattern_address_street));
const $if_content__setup = ($scope) => {
	$if_content__$pattern_address_street._($scope);
	$if_content__$address_street._($scope);
};
const $if_content__$address_street = /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => _text($scope["#text/1"], $scope._.$address_street));
const $pattern3 = ($scope, $pattern) => $pattern_address_street($scope, $pattern.address.street);
const $pattern_address_street = /*@__PURE__*/ _const("$pattern_address_street", $if_content__$pattern_address_street);
const $pattern4 = ($scope, $pattern2) => $address_street($scope, $pattern2.address.street);
const $input_user = ($scope, input_user) => {
	$pattern3($scope, input_user);
	$pattern4($scope, input_user);
};
const $address_street = /*@__PURE__*/ _const("$address_street", $if_content__$address_street);
const $if = /*@__PURE__*/ _if("#text/1", "<p> </p><p> </p>", "D lD ", $if_content__setup);
const $shown = /*@__PURE__*/ _let("shown/11", ($scope) => $if($scope, $scope.shown ? 0 : 1));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$shown($scope, !$scope.shown);
}));
function $setup($scope) {
	$shown($scope, true);
	$setup__script($scope);
}
const $input = ($scope, input) => $input_user($scope, input.user);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
