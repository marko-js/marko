// template.marko
const $template = "<button>toggle</button><!><!>";
const $walks = " b%c";
const $await_content__$params = ($scope, v) => _text($scope["#text/0"], v);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<em> </em>", "D ");
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__input_p = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_p#3", "input_p/8", ($scope) => $try_content__await_promise($scope, $scope._._.input_p), ($scope) => $scope._._, "__tests__/template.marko/subscribers/input_p#7", 0);
const $try_content__setup = ($scope) => {
	$try_content__input_p($scope);
	$await_content($scope);
};
const $catch_content__input_title = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_title#2", "input_title/7", ($scope) => _text($scope["#text/0"], $scope._._.input_title), ($scope) => $scope._._, "__tests__/template.marko/subscribers/input_title#5", 0);
const $catch_content__setup = $catch_content__input_title;
const $catch_content__$params = ($scope, err) => _text($scope["#text/1"], err?.message);
const $catch_content = _content_resume("__tests__/template.marko/content#1", "<p><!> <!></p>", "D%c%", $catch_content__setup, $catch_content__$params);
const $if_content__try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content__setup, 0, $catch_content);
const $if_content__setup = $if_content__try;
const $if = /*@__PURE__*/ _if("#text/1", "<!><!><!>", "b%", $if_content__setup);
const $show = /*@__PURE__*/ _fill("__tests__/template.marko/fill/show#4", /*@__PURE__*/ _fill_let("show/6", ($scope) => $if($scope, $scope.show ? 0 : 1)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$show($scope, !$scope.show);
}));
function $setup($scope) {
	$show($scope, true);
	$setup__script($scope);
}
const $input = ($scope, input) => {
	$input_title($scope, input.title);
	$input_p($scope, input.p);
};
const $input_title__closure = /*@__PURE__*/ _closure($catch_content__input_title);
const $input_title = /*@__PURE__*/ _const("input_title", $input_title__closure);
const $input_p__closure = /*@__PURE__*/ _closure($try_content__input_p);
const $input_p = /*@__PURE__*/ _const("input_p", $input_p__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
