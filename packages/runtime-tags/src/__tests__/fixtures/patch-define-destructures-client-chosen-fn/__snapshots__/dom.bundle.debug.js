// template.marko
const $Show_content__walks = " b";
const $Show_content__template = "<output></output>";
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<button>toggle</button>`)($Show_content__template);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}& b`)($Show_content__walks);
const $Show_content__get__script = _script("__tests__/template.marko/effect/get#4", ($scope) => {
	_debug_el_read($scope["#output/0"]).textContent = $scope.get();
	console.log("run", $scope.get());
});
const $Show_content__get = /*@__PURE__*/ _const("get", $Show_content__get__script);
const $Show_content__$params = ($scope, $params2) => $Show_content__$temp($scope, $params2[0]);
const $Show_content__$temp = ($scope, $temp) => $Show_content__get($scope, $temp.get);
const $upper__OR__up__OR__low = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/upper+up+low#6", 8, ($scope) => $Show_content__get($scope["#childScope/0"], $scope.upper ? $scope.up : $scope.low), 2);
const $upper = /*@__PURE__*/ _fill("__tests__/template.marko/fill/upper#5", /*@__PURE__*/ _fill_let("upper/5", $upper__OR__up__OR__low));
const $setup__script = _script("__tests__/template.marko/effect#2", ($scope) => _on($scope["#button/1"], "click", function() {
	$upper($scope, !$scope.upper);
}));
function $setup($scope) {
	$upper($scope, false);
	$setup__script($scope);
}
const $up2 = /*@__PURE__*/ _const("up", $upper__OR__up__OR__low);
const $low2 = /*@__PURE__*/ _const("low", $upper__OR__up__OR__low);
const $input_title = /*@__PURE__*/ _const("input_title", ($scope) => {
	$up2($scope, $up($scope));
	$low2($scope, $low($scope));
});
const $input = ($scope, input) => $input_title($scope, input.title);
const $up = ($scope) => () => "U" + $scope.input_title;
const $low = ($scope) => () => "l" + $scope.input_title;
_resumed[_filled_id("__tests__/template.marko/fn/$up#0 input_title")] = $up;
_resumed[_filled_id("__tests__/template.marko/fn/$low#1 input_title")] = $low;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
