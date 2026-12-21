// template.marko
const $template = "<main><!><!><button> </button></main>";
const $walks = "D%b%b D m";
function boom(error) {
	throw error;
}
const $catch_content2__$params = ($scope, err) => _text($scope["#text/0"], err?.message);
const $catch_content2 = _content_resume("__tests__/template.marko/content#4", "<i> </i>", "D ", 0, $catch_content2__$params);
const $catch_content__$params = ($scope, err) => _text($scope["#text/0"], err);
const $catch_content = _content_resume("__tests__/template.marko/content#3", "<b> </b>", "D ", 0, $catch_content__$params);
const $try_content2__input_error = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_error#2", "input_error/8", ($scope) => _text($scope["#text/0"], $scope._.input_error ? boom($scope._.input_error) : "ok"));
const $try_content2__setup = $try_content2__input_error;
const $try_content__input_error = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_error#1", "input_error/8", ($scope) => _text($scope["#text/0"], $scope._.input_error ? boom($scope._.input_error) : "ok"));
const $try_content__setup = $try_content__input_error;
const $count = /*@__PURE__*/ _fill("__tests__/template.marko/fill/count#5", /*@__PURE__*/ _fill_let("count/7", ($scope) => _text($scope["#text/3"], $scope.count)));
const $try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
const $try2 = /*@__PURE__*/ _try("#text/1", "<p> </p>", "D ", $try_content2__setup, 0, $catch_content2);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/2"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$count($scope, 0);
	$try($scope);
	$try2($scope);
	$setup__script($scope);
}
const $input = ($scope, input) => $input_error($scope, input.error);
const $input_error__closure = /*@__PURE__*/ _closure($try_content__input_error, $try_content2__input_error);
const $input_error = /*@__PURE__*/ _const("input_error", $input_error__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
