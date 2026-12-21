// template.marko
const $template = "<main><!><button>t</button></main>";
const $walks = "D%b l";
const $if_content__input_attrs__OR__on__script = _script("__tests__/template.marko/effect/input_attrs+on#1", ($scope) => _attrs_script($scope, "#a/0"));
const $if_content__input_attrs__OR__on = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_attrs+on#6", 1, ($scope) => {
	_attrs($scope, "#a/0", {
		...$scope._.input_attrs,
		class: $scope._.on ? "on" : "off"
	});
	$if_content__input_attrs__OR__on__script($scope);
});
const $if_content__input_attrs = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_attrs#4", /*@__PURE__*/ _if_closure("#text/0", 0, $if_content__input_attrs__OR__on));
const $if_content__setup = ($scope) => {
	$if_content__input_attrs._($scope);
	$if_content__on._($scope);
};
const $if_content__on = /*@__PURE__*/ _register("__tests__/template.marko/setup/on#5", /*@__PURE__*/ _if_closure("#text/0", 0, $if_content__input_attrs__OR__on));
const $on = /*@__PURE__*/ _fill("__tests__/template.marko/fill/on#2", /*@__PURE__*/ _fill_let("on/6", $if_content__on));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$on($scope, !$scope.on);
}));
function $setup($scope) {
	$on($scope, false);
	$setup__script($scope);
}
const $if = /*@__PURE__*/ _if("#text/0", "<a>go</a>", " ", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_attrs($scope, input.attrs);
};
const $input_attrs = /*@__PURE__*/ _const("input_attrs", $if_content__input_attrs);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
