// template.marko
const $Keeper_content__walks = " b";
const $Keeper_content__template = "<button>press</button>";
const $template = /*@__PURE__*/ ((_w0) => `<div></div>${_w0}`)($Keeper_content__template);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&`)($Keeper_content__walks);
function refOf(input) {
	return input.getRef();
}
const $Keeper_content__ref = /*@__PURE__*/ _const("ref");
const $Keeper_content__input = ($scope, input) => $Keeper_content__ref($scope, refOf(input));
const $Keeper_content__setup__script = _script("__tests__/template.marko_1", ($scope) => _on($scope["#button/0"], "click", function() {
	$scope.ref().textContent = "pressed";
}));
const $Keeper_content__setup = $Keeper_content__setup__script;
const $Keeper_content__$params = ($scope, $params2) => $Keeper_content__input($scope, $params2[0]);
const $el_getter = _el_resume("__tests__/template.marko_0_#div#0", "#div/0");
function $setup($scope) {
	$Keeper_content__setup($scope["#childScope/1"]);
	$Keeper_content__input($scope["#childScope/1"], { getRef: $getRef($scope) });
}
const $getRef = ($scope) => function() {
	return $el_getter($scope);
};
_resumed["__tests__/template.marko_0/getRef"] = $getRef;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
