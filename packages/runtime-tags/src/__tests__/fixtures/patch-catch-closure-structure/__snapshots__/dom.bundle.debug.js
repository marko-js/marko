// template.marko
const $template = "<main><!><button> </button></main>";
const $walks = "D%b D m";
function boom(error) {
	throw error;
}
const $try_content__input_error = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_error#5", "input_error/9", ($scope) => _text($scope["#text/0"], $scope._.input_error ? boom($scope._.input_error) : "ok"));
const $try_content__setup = $try_content__input_error;
const $if_content__input_detail__script = _script_patch(_filled_id("__tests__/template.marko/effect/input_detail#3 ^^input_detail"), ($scope) => console.log("detail", $scope._._.input_detail));
const $if_content__input_detail = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_detail#4", "input_detail/8", ($scope) => {
	_text($scope["#text/0"], $scope._._.input_detail);
	$if_content__input_detail__script($scope);
}, ($scope) => $scope._._, "__tests__/template.marko/subscribers/input_detail#7", 1);
const $if_content__setup = $if_content__input_detail;
const $catch_content__if = /*@__PURE__*/ _if("#text/1", "<i> </i>", "D ", $if_content__setup);
const $catch_content__input_detail = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_detail#2", "input_detail/8", ($scope) => $catch_content__if($scope, $scope._.input_detail ? 0 : 1), 0, "__tests__/template.marko/subscribers/input_detail#7", 0);
const $catch_content__setup = $catch_content__input_detail;
const $catch_content__$params = ($scope, err) => _text($scope["#text/0"], err?.message);
const $catch_content = _content_resume("__tests__/template.marko/content#1", "<b> </b><!><!>", "D l%", $catch_content__setup, $catch_content__$params);
const $count = /*@__PURE__*/ _fill("__tests__/template.marko/fill/count#6", /*@__PURE__*/ _fill_let("count/7", ($scope) => _text($scope["#text/2"], $scope.count)));
const $try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$count($scope, 0);
	$try($scope);
	$setup__script($scope);
}
const $input = ($scope, input) => {
	$input_detail($scope, input.detail);
	$input_error($scope, input.error);
};
const $input_detail__closure = /*@__PURE__*/ _closure($catch_content__input_detail, $if_content__input_detail);
const $input_detail = /*@__PURE__*/ _const("input_detail", $input_detail__closure);
const $input_error__closure = /*@__PURE__*/ _closure($try_content__input_error);
const $input_error = /*@__PURE__*/ _const("input_error", $input_error__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
