// template.marko
const $template = "<button> </button><!><!>";
const $walks = " D l%c";
function boom(message) {
	throw new Error(message);
}
const $if_content2__setup = ($scope) => _text($scope["#text/0"], boom("late"));
const $if_content__if = /*@__PURE__*/ _if("#text/0", "<p> </p>", "D ", $if_content2__setup);
const $if_content__open = _fill_resume("__tests__/template.marko/fill/open#11", /*@__PURE__*/ _fill_let("open/1", ($scope) => $if_content__if($scope, $scope.open ? 0 : 1)));
const $if_content__setup = ($scope) => $if_content__open($scope, true);
const $catch_content__$params = ($scope, err) => _text($scope["#text/0"], err?.message);
const $catch_content = _content_resume("__tests__/template.marko/content#5", "<p> </p>", "D ", 0, $catch_content__$params);
const $placeholder_content = _content_resume("__tests__/template.marko/content#4", "<em>loading</em>");
const $await_content__input_msg = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_msg#2", "input_msg/10", ($scope) => _text($scope["#text/0"], $scope._._._.input_msg), ($scope) => $scope._._._);
const $await_content__setup = ($scope) => {
	$await_content__input_msg($scope);
	$await_content__input_show($scope);
};
const $await_content__if = /*@__PURE__*/ _if("#text/1", "<!><!><!>", "b%", $if_content__setup);
const $await_content__input_show = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_show#3", "input_show/11", ($scope) => $await_content__if($scope, $scope._._._.input_show ? 0 : 1), ($scope) => $scope._._._);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<div id=done><!> done</div><!><!>", "D%l%", $await_content__setup);
const $try_content2__await_promise = /*@__PURE__*/ _await_promise("#text/0");
const $try_content2__input_promise = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_promise#1", "input_promise/9", ($scope) => $try_content2__await_promise($scope, $scope._._.input_promise), ($scope) => $scope._._);
const $try_content2__setup = ($scope) => {
	$try_content2__input_promise($scope);
	$await_content($scope);
};
const $try_content__try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content2__setup, 0, $catch_content);
const $try_content__setup = $try_content__try;
const $count = /*@__PURE__*/ _fill("__tests__/template.marko/fill/count#6", /*@__PURE__*/ _fill_let("count/8", ($scope) => _text($scope["#text/1"], $scope.count)));
const $try = /*@__PURE__*/ _try("#text/2", "<section><!></section>", "D%", $try_content__setup, $placeholder_content);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$count($scope, 0);
	$try($scope);
	$setup__script($scope);
}
const $input = ($scope, input) => {
	$input_promise($scope, input.promise);
	$input_msg($scope, input.msg);
	$input_show($scope, input.show);
};
const $input_promise__closure = /*@__PURE__*/ _closure($try_content2__input_promise);
const $input_promise = /*@__PURE__*/ _const("input_promise", $input_promise__closure);
const $input_msg__closure = /*@__PURE__*/ _closure($await_content__input_msg);
const $input_msg = /*@__PURE__*/ _const("input_msg", $input_msg__closure);
const $input_show__closure = /*@__PURE__*/ _closure($await_content__input_show);
const $input_show = /*@__PURE__*/ _const("input_show", $input_show__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
