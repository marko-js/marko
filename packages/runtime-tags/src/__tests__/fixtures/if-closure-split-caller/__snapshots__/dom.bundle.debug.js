// tags/panel.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = ($_) => {};
const $if_content2__input_label = /*@__PURE__*/ _closure_get("input_label/6", ($scope) => _text($scope["#text/0"], $scope._._.input_label), ($scope) => $scope._._, "__tests__/tags/panel.marko/subscribe/input_label#1");
const $if_content2__setup = ($scope) => {
	$if_content2__input_label($scope);
	$if_content2__input_suffix($scope);
};
const $if_content2__input_suffix = /*@__PURE__*/ _closure_get("input_suffix/7", ($scope) => _text($scope["#text/1"], $scope._._.input_suffix), ($scope) => $scope._._, "__tests__/tags/panel.marko/subscribe/input_suffix#2");
const $if_content__if = /*@__PURE__*/ _if("#text/1", "<span><!><!></span>", "D%b%", $if_content2__setup);
const $if_content__open = /*@__PURE__*/ _let("open/2", ($scope) => $if_content__if($scope, $scope.open ? 0 : 1));
const $if_content__setup__script = _script("__tests__/tags/panel.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$if_content__open($scope, !$scope.open);
}));
const $if_content__setup = ($scope) => {
	$if_content__open($scope, true);
	$if_content__setup__script($scope);
};
const $if = /*@__PURE__*/ _if("#text/0", "<button>toggle</button><!><!>", " b%", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_label($scope, input.label);
	$input_suffix($scope, input.suffix);
};
const $input_label__closure = /*@__PURE__*/ _closure($if_content2__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
const $input_suffix__closure = /*@__PURE__*/ _closure($if_content2__input_suffix);
const $input_suffix = /*@__PURE__*/ _const("input_suffix", $input_suffix__closure);
var panel_default = /*@__PURE__*/ _template("__tests__/tags/panel.marko", $template$1, "b%c", 0, $input);

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1) => `<button class=show>show</button>${_w0}${_w1}<!>`)($template$1, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1) => ` b/${_w0}&/${_w1}&b`)("b%c", "b%c");
const $visible = /*@__PURE__*/ _let("visible/3", ($scope) => $input_show($scope["#childScope/2"], $scope.visible));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$visible($scope, !$scope.visible);
}));
function $setup($scope) {
	$input_show($scope["#childScope/1"], false);
	$input_label($scope["#childScope/1"], "hidden");
	$input_suffix($scope["#childScope/1"], "unused");
	$input_label($scope["#childScope/2"], "kept");
	$input_suffix($scope["#childScope/2"], "!");
	$visible($scope, false);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
