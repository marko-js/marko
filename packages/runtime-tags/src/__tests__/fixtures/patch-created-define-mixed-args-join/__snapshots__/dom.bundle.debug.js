// template.marko
const $Label_content__walks = "D l";
const $Label_content__template = "<em> </em>";
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $Label_content__a__OR__b = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/a+b#10", 5, ($scope) => _text($scope["#text/0"], $scope.a + $scope.b));
const $Label_content__a = /*@__PURE__*/ _const("a", $Label_content__a__OR__b);
const $Label_content__b = /*@__PURE__*/ _const("b", $Label_content__a__OR__b);
const $Label_content__$params = ($scope, $params3) => $Label_content__$temp($scope, $params3[0]);
const $Label_content__$temp = ($scope, $temp2) => {
	$Label_content__a($scope, $temp2.a);
	$Label_content__b($scope, $temp2.b);
};
const $Box_content__a__OR__b__script = _script_patch(_filled_id("__tests__/template.marko/effect/a+b#2 a b"), ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", $scope.a, $scope.b);
});
const $Box_content__a__OR__b = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/a+b#9", 4, $Box_content__a__OR__b__script);
const $Box_content__a = /*@__PURE__*/ _const("a", $Box_content__a__OR__b);
const $Box_content__b = /*@__PURE__*/ _const("b", $Box_content__a__OR__b);
const $Box_content__$params = ($scope, $params2) => $Box_content__$temp($scope, $params2[0]);
const $Box_content__$temp = ($scope, $temp) => {
	$Box_content__a($scope, $temp.a);
	$Box_content__b($scope, $temp.b);
};
const $if_content__input_error = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_error#7", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => {
	$Box_content__a($scope["#childScope/3"], $scope._.input_error);
	$Box_content__b($scope["#childScope/4"], $scope._.input_error);
	$Label_content__a($scope["#childScope/6"], $scope._.input_error);
	$Label_content__b($scope["#childScope/7"], $scope._.input_error);
}));
const $if_content__q = /*@__PURE__*/ _fill("__tests__/template.marko/fill/q#5", /*@__PURE__*/ _fill_let("q/8", ($scope) => {
	_text($scope["#text/1"], $scope.q);
	$Box_content__a($scope["#childScope/2"], $scope.q);
	$Box_content__a($scope["#childScope/4"], $scope.q);
	$Label_content__a($scope["#childScope/5"], $scope.q);
	$Label_content__a($scope["#childScope/7"], $scope.q);
}));
const $if_content__r = _fill_resume("__tests__/template.marko/fill/r#6", /*@__PURE__*/ _fill_let("r/9", ($scope) => {
	$Box_content__b($scope["#childScope/2"], $scope.r);
	$Label_content__b($scope["#childScope/5"], $scope.r);
}));
const $if_content__setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$if_content__q($scope, $scope.q + "!");
}));
const $if_content__setup = ($scope) => {
	$if_content__input_error._($scope);
	$Box_content__b($scope["#childScope/3"], "s");
	$Label_content__b($scope["#childScope/6"], "s");
	$if_content__q($scope, "q");
	$if_content__r($scope, "r");
	$if_content__setup__script($scope);
};
const $if = /*@__PURE__*/ _if("#text/0", /*@__PURE__*/ ((_w0, _w1, _w2) => `<button class=q> </button>${_w0}${_w1}${_w2}`)($Label_content__template, $Label_content__template, $Label_content__template), /*@__PURE__*/ ((_w0, _w1, _w2) => ` D /&/&/&l/${_w0}&/${_w1}&/${_w2}&`)($Label_content__walks, $Label_content__walks, $Label_content__walks), $if_content__setup, "<p>ok</p>");
const $input_error = /*@__PURE__*/ _const("input_error", ($scope) => {
	$if($scope, $scope.input_error ? 0 : 1);
	$if_content__input_error($scope);
});
const $input = ($scope, input) => $input_error($scope, input.error);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
