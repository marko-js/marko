// template.marko
const $template = "<button> </button><main></main>";
const $walks = " D l b";
const $if_content__label__script = _script_patch(_filled_id("__tests__/template.marko/effect/label#1 label"), ($scope) => document.querySelector("main").dataset.label = $scope.label);
const $if_content__label = /*@__PURE__*/ _const("label", $if_content__label__script);
const $if_content__input_title = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_title#4", /*@__PURE__*/ _if_closure("#main/2", 0, ($scope) => $if_content__label($scope, $scope._.input_title + "!")));
const $if_content__setup = $if_content__input_title;
const $clicks = /*@__PURE__*/ _fill("__tests__/template.marko/fill/clicks#2", /*@__PURE__*/ _fill_let("clicks/7", ($scope) => _text($scope["#text/1"], $scope.clicks)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$clicks($scope, +$scope.clicks + 1);
}));
function $setup($scope) {
	$clicks($scope, 0);
	$setup__script($scope);
}
const $if = /*@__PURE__*/ _if("#main/2", "<p>shown</p>", 0, $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_title($scope, input.title);
};
const $input_title = /*@__PURE__*/ _const("input_title", $if_content__input_title);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
