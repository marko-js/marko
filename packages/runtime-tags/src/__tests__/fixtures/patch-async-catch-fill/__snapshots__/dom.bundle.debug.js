// template.marko
const $template = "<main><!><button> </button></main>";
const $walks = "D%b D m";
const $await_content__$params = ($scope, value) => _text($scope["#text/0"], value);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<em> </em>", "D ");
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__input_promise = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_promise#3", "input_promise/9", ($scope) => $try_content__await_promise($scope, $scope._.input_promise));
const $try_content__setup = ($scope) => {
	$try_content__input_promise($scope);
	$await_content($scope);
};
const $catch_content__input_title = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_title#2", "input_title/8", ($scope) => _text($scope["#text/0"], $scope._.input_title), 0, "__tests__/template.marko/subscribers/input_title#5", 0);
const $catch_content__setup = $catch_content__input_title;
const $catch_content__$params = ($scope, err) => _text($scope["#text/1"], err?.message);
const $catch_content = _content_resume("__tests__/template.marko/content#1", "<p><!> <!></p>", "D%c%", $catch_content__setup, $catch_content__$params);
const $n = /*@__PURE__*/ _fill("__tests__/template.marko/fill/n#4", /*@__PURE__*/ _fill_let("n/7", ($scope) => _text($scope["#text/2"], $scope.n)));
const $try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content__setup, 0, $catch_content);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
function $setup($scope) {
	$n($scope, 0);
	$try($scope);
	$setup__script($scope);
}
const $input = ($scope, input) => {
	$input_title($scope, input.title);
	$input_promise($scope, input.promise);
};
const $input_title__closure = /*@__PURE__*/ _closure($catch_content__input_title);
const $input_title = /*@__PURE__*/ _const("input_title", $input_title__closure);
const $input_promise__closure = /*@__PURE__*/ _closure($try_content__input_promise);
const $input_promise = /*@__PURE__*/ _const("input_promise", $input_promise__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
