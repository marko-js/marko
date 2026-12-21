// template.marko
const $template = "<button>retry <!></button><!><output> </output>";
const $walks = " Db%l%bD l";
const $await_content2__$params = ($scope, w) => _text($scope["#text/0"], w);
const $catch_content__$params = ($scope, err) => _text($scope["#text/0"], err?.message);
const $catch_content = _content_resume("__tests__/template.marko/content#6", "<b> </b>", "D ", 0, $catch_content__$params);
const $placeholder_content = _content_resume("__tests__/template.marko/content#5", "Loading");
const $await_content__input_msg = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_msg#4", "input_msg/11", ($scope) => _text($scope["#text/1"], $scope._._.input_msg), ($scope) => $scope._._);
const $await_content__setup = $await_content__input_msg;
const $await_content__$params = ($scope, v) => _text($scope["#text/0"], v);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<em><!> <!></em>", "D%c%", $await_content__setup);
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__input_promise = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_promise#1", "input_promise/10", ($scope) => $try_content__await_promise($scope, $scope._.input_promise));
const $try_content__setup = ($scope) => {
	$try_content__input_promise($scope);
	$try_content__input_second($scope);
	$try_content__attempt($scope);
	$await_content($scope);
	$await_content2($scope);
};
const $await_content2 = /*@__PURE__*/ _await_content("#text/1", "<p> </p>", "D ");
const $try_content__await_promise2 = /*@__PURE__*/ _await_promise("#text/1", $await_content2__$params);
const $try_content__input_second__OR__attempt = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_second+attempt#9", 2, ($scope) => $try_content__await_promise2($scope, $scope._.attempt === 1 ? $scope._.input_second : Promise.reject(new Error("nope"))));
const $try_content__input_second = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_second#2", "input_second/12", $try_content__input_second__OR__attempt);
const $try_content__attempt = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/attempt#3", "attempt/13", $try_content__input_second__OR__attempt);
const $attempt__closure = /*@__PURE__*/ _closure($try_content__attempt);
const $attempt = /*@__PURE__*/ _fill("__tests__/template.marko/fill/attempt#7", /*@__PURE__*/ _fill_let("attempt/9", ($scope) => {
	_text($scope["#text/1"], $scope.attempt);
	$attempt__closure($scope);
}));
const $try = /*@__PURE__*/ _try("#text/2", "<!><!><!><!>", "b%b%", $try_content__setup, $placeholder_content, $catch_content);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$attempt($scope, +$scope.attempt + 1);
}));
function $setup($scope) {
	$attempt($scope, 1);
	$try($scope);
	$setup__script($scope);
}
const $input_msg__closure = /*@__PURE__*/ _closure($await_content__input_msg);
const $input_msg = /*@__PURE__*/ _const("input_msg", ($scope) => {
	_text($scope["#text/3"], $scope.input_msg);
	$input_msg__closure($scope);
});
const $input = ($scope, input) => {
	$input_promise($scope, input.promise);
	$input_msg($scope, input.msg);
	$input_second($scope, input.second);
};
const $input_promise__closure = /*@__PURE__*/ _closure($try_content__input_promise);
const $input_promise = /*@__PURE__*/ _const("input_promise", $input_promise__closure);
const $input_second__closure = /*@__PURE__*/ _closure($try_content__input_second);
const $input_second = /*@__PURE__*/ _const("input_second", $input_second__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
