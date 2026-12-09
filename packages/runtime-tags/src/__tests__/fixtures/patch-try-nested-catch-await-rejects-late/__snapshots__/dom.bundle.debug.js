// template.marko
const $template = "<main><!></main>";
const $walks = "D%l";
const $await_content2__$params = ($scope, value) => _text($scope["#text/0"], value);
const $await_content__$params = ($scope, detail) => _text($scope["#text/0"], detail);
const $catch_content2__$params = ($scope, err) => _text($scope["#text/0"], err?.message);
const $catch_content2 = _content_resume("__tests__/template.marko_4*content", "<span> </span>", "D ", 0, $catch_content2__$params);
const $await_content2 = /*@__PURE__*/ _await_content("#text/0", "<em> </em>", "D ");
const $try_content2__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content2__$params);
const $try_content2__input_value = /*@__PURE__*/ _closure_get("input_value/6", ($scope) => $try_content2__await_promise($scope, $scope._._.input_value), "__tests__/template.marko_3_input_value#0:4/subscribe", ($scope) => $scope._._);
const $try_content2__setup = ($scope) => {
	$try_content2__input_value($scope);
	$await_content2($scope);
};
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<b> </b>", "D ");
const $catch_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $catch_content__input_detail = /*@__PURE__*/ _closure_get("input_detail/5", ($scope) => $catch_content__await_promise($scope, $scope._._.input_detail), "__tests__/template.marko_2_input_detail#0:3/subscribe", ($scope) => $scope._._, "__tests__/template.marko_0_input_detail#3/subscribers", 0);
const $catch_content__setup = ($scope) => {
	$catch_content__input_detail($scope);
	$await_content($scope);
};
const $catch_content = _content_resume("__tests__/template.marko_2*content", "<!><!><!>", "b%", $catch_content__setup);
const $try_content__try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content2__setup, 0, $catch_content);
const $try_content__setup = $try_content__try;
const $try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content__setup, 0, $catch_content2);
const $setup = $try;
const $input = ($scope, input) => {
	$input_detail($scope, input.detail);
	$input_value($scope, input.value);
};
const $input_detail__closure = /*@__PURE__*/ _closure($catch_content__input_detail);
const $input_detail = /*@__PURE__*/ _const("input_detail", $input_detail__closure);
const $input_value__closure = /*@__PURE__*/ _closure($try_content2__input_value);
const $input_value = /*@__PURE__*/ _const("input_value", $input_value__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "D%l", $setup, $input);
