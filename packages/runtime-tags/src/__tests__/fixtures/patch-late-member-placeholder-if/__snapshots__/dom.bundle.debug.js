// template.marko
const $template = "<button>t</button><!><!>";
const $walks = " b%c";
const $placeholder_content = _content_resume("__tests__/template.marko/content#4", "loading");
const $if_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_label#3", "input_label/8", ($scope) => _text($scope["#text/0"], $scope._._._.input_label), ($scope) => $scope._._._, "__tests__/template.marko/subscribers/input_label#8", 0);
const $if_content__setup = $if_content__input_label;
const $await_content__if = /*@__PURE__*/ _if("#text/0", "<span> </span>", "D ", $if_content__setup);
const $await_content__open = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/open#2", "open/9", ($scope) => $await_content__if($scope, $scope._._.open ? 0 : 1), ($scope) => $scope._._);
const $await_content__setup = $await_content__open;
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<!><!><!>", "b%", $await_content__setup);
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0");
const $try_content__input_outer = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_outer#1", "input_outer/7", ($scope) => $try_content__await_promise($scope, $scope._.input_outer));
const $try_content__setup = ($scope) => {
	$try_content__input_outer($scope);
	$await_content($scope);
};
const $open__closure = /*@__PURE__*/ _closure($await_content__open);
const $open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#5", /*@__PURE__*/ _fill_let("open/6", $open__closure));
const $try = /*@__PURE__*/ _try("#text/1", "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$open($scope, true);
	$try($scope);
	$setup__script($scope);
}
const $input = ($scope, input) => {
	$input_outer($scope, input.outer);
	$input_label($scope, input.label);
};
const $input_outer__closure = /*@__PURE__*/ _closure($try_content__input_outer);
const $input_outer = /*@__PURE__*/ _const("input_outer", $input_outer__closure);
const $input_label__closure = /*@__PURE__*/ _closure($if_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
