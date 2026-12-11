// template.marko
const $template = "<form method=POST action=/main><input name=main></form><!><!>";
const $walks = "D l%c";
const $setup = ($_) => {};
const $await_content2__$params = ($scope, x) => _text($scope["#text/0"], x);
const $await_content__$params = ($scope, thread) => _text($scope["#text/0"], thread);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<p> </p>", "D ");
const $if_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $if_content__input_thread = /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $if_content__await_promise($scope, $scope._.input_thread), "__tests__/template.marko_1_input_thread#0:7/setup");
const $if_content__setup = ($scope) => {
	$if_content__input_thread._($scope);
	$if_content__p._($scope);
	$await_content($scope);
	$await_content2($scope);
};
const $await_content2 = /*@__PURE__*/ _await_content("#text/1", "<b> </b>", "D ");
const $if_content__await_promise2 = /*@__PURE__*/ _await_promise("#text/1", $await_content2__$params);
const $if_content__p = /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $if_content__await_promise2($scope, $scope._.p), "__tests__/template.marko_1_p#0:8/setup");
const $p = _fill_let_resume("__tests__/template.marko_0_p#8/fill", "p/8", $if_content__p);
const $input_promise = $p;
const $input_main = /*@__PURE__*/ _const("input_main", ($scope) => _attr_input_value_default($scope, "#input/0", $scope.input_main));
const $if = /*@__PURE__*/ _if("#text/1", "<!><!><!><!>", "b%b%", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_promise($scope, input.promise);
	$input_main($scope, input.main);
	$input_show($scope, input.show);
	$input_thread($scope, input.thread);
};
const $input_thread = /*@__PURE__*/ _const("input_thread", $if_content__input_thread);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, 0, $input);
