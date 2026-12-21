// template.marko
const $Box_content__walks = " D l";
const $Box_content__template = "<button class=inc> </button>";
const $Label_content__walks = "D l";
const $Label_content__template = "<em> </em>";
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $Label_content__v__OR__m = /*@__PURE__*/ _or(5, ($scope) => _text($scope["#text/0"], $scope.v + $scope.m));
const $Label_content__m = _fill_resume("__tests__/template.marko/fill/m#9", /*@__PURE__*/ _fill_let("m/4", $Label_content__v__OR__m));
const $Label_content__setup = ($scope) => $Label_content__m($scope, 1);
const $Label_content__v = /*@__PURE__*/ _const("v", $Label_content__v__OR__m);
const $Label_content__$params = ($scope, $params3) => $Label_content__$temp($scope, $params3[0]);
const $Label_content__$temp = ($scope, $temp2) => $Label_content__v($scope, $temp2.v);
const $Box_content__v__OR__n__script = _script("__tests__/template.marko/effect/v+n#2", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", $scope.n, $scope.v);
});
const $Box_content__v__OR__n = /*@__PURE__*/ _or(6, $Box_content__v__OR__n__script);
const $Box_content__n = /*@__PURE__*/ _fill("__tests__/template.marko/fill/n#8", /*@__PURE__*/ _fill_let("n/5", ($scope) => {
	_text($scope["#text/1"], $scope.n);
	$Box_content__v__OR__n($scope);
}));
const $Box_content__setup__script = _script("__tests__/template.marko/effect#3", ($scope) => _on($scope["#button/0"], "click", function() {
	$Box_content__n($scope, +$scope.n + 1);
}));
const $Box_content__setup = ($scope) => {
	$Box_content__n($scope, 0);
	$Box_content__setup__script($scope);
};
const $Box_content__v = /*@__PURE__*/ _const("v", $Box_content__v__OR__n);
const $Box_content__$params = ($scope, $params2) => $Box_content__$temp($scope, $params2[0]);
const $Box_content__$temp = ($scope, $temp) => $Box_content__v($scope, $temp.v);
const $if_content__q = /*@__PURE__*/ _fill("__tests__/template.marko/fill/q#6", /*@__PURE__*/ _fill_let("q/4", ($scope) => {
	_text($scope["#text/1"], $scope.q);
	$Box_content__v($scope["#childScope/2"], $scope.q);
	$Label_content__v($scope["#childScope/3"], $scope.q);
}));
const $if_content__setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$if_content__q($scope, $scope.q + "!");
}));
const $if_content__setup = ($scope) => {
	$Box_content__setup($scope["#childScope/2"]);
	$Label_content__setup($scope["#childScope/3"]);
	$if_content__q($scope, "q");
	$if_content__setup__script($scope);
};
const $if = /*@__PURE__*/ _if("#text/0", /*@__PURE__*/ ((_w0, _w1) => `<button class=q> </button>${_w0}${_w1}`)($Box_content__template, $Label_content__template), /*@__PURE__*/ ((_w0, _w1) => ` D l/${_w0}&/${_w1}&`)($Box_content__walks, $Label_content__walks), $if_content__setup, "<p>ok</p>");
const $input_error = ($scope, input_error) => $if($scope, input_error ? 0 : 1);
const $input = ($scope, input) => $input_error($scope, input.error);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
