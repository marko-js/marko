// template.marko
const $template = "<button> </button><!><!>";
const $walks = " D l%c";
const $await_content = /*@__PURE__*/ _await_content("#text/0", "done");
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0");
const $try_content__input_promise = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_promise#3", "input_promise/10", ($scope) => $try_content__await_promise($scope, $scope._._.input_promise), ($scope) => $scope._._, "__tests__/template.marko/subscribers/input_promise#8", 0);
const $try_content__setup = ($scope) => {
	$try_content__input_promise($scope);
	$await_content($scope);
};
const $catch_content__input_title = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_title#2", "input_title/9", ($scope) => _text($scope["#text/1"], $scope._._.input_title), ($scope) => $scope._._, "__tests__/template.marko/subscribers/input_title#6", 0);
const $catch_content__setup = $catch_content__input_title;
const $catch_content__$params = ($scope, err) => _text($scope["#text/0"], err?.message);
const $catch_content = _content_resume("__tests__/template.marko/content#1", "<em><!> <!></em>", "D%c%", $catch_content__setup, $catch_content__$params);
const $if_content__try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content__setup, 0, $catch_content);
const $if_content__setup = $if_content__try;
const $count = /*@__PURE__*/ _fill("__tests__/template.marko/fill/count#4", /*@__PURE__*/ _fill_let("count/8", ($scope) => _text($scope["#text/1"], $scope.count)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$count($scope, 0);
	$setup__script($scope);
}
const $if = /*@__PURE__*/ _if("#text/2", "<!><!><!>", "b%", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_title($scope, input.title);
	$input_promise($scope, input.promise);
};
const $input_title__closure = /*@__PURE__*/ _closure($catch_content__input_title);
const $input_title = /*@__PURE__*/ _const("input_title", $input_title__closure);
const $input_promise__closure = /*@__PURE__*/ _closure($try_content__input_promise);
const $input_promise = /*@__PURE__*/ _const("input_promise", $input_promise__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
