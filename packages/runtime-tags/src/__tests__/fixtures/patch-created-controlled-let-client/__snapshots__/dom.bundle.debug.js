// template.marko
const $Counter_content__walks = " D l";
const $Counter_content__template = "<button> </button>";
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $if_content__value = /*@__PURE__*/ _let_change("value/4", ($scope) => _text($scope["#text/1"], $scope.value));
const $if_content__quantity = /*@__PURE__*/ _fill("__tests__/template.marko/fill/quantity#6", /*@__PURE__*/ _fill_let("quantity/3", ($scope) => {
	$Counter_content__initial($scope["#childScope/2"], $scope.quantity);
	$if_content__value($scope, $scope.quantity, $valueChange2($scope));
}));
const $if_content__setup__script = _script("__tests__/template.marko/effect#4", ($scope) => _on($scope["#button/0"], "click", function() {
	$if_content__value($scope, +$scope.value + 1);
}));
const $if_content__setup = ($scope) => {
	$Counter_content__setup($scope["#childScope/2"]);
	$if_content__quantity($scope, 1);
	$if_content__setup__script($scope);
};
const $Counter_content__field = /*@__PURE__*/ _let_change("field/6", ($scope) => _text($scope["#text/1"], $scope.field));
const $Counter_content__count = _let("count/5", ($scope) => $Counter_content__field($scope, $scope.count, $valueChange($scope)));
const $Counter_content__initial = $Counter_content__count;
const $Counter_content__setup__script = _script("__tests__/template.marko/effect#3", ($scope) => _on($scope["#button/0"], "click", function() {
	$Counter_content__field($scope, +$scope.field + 1);
}));
const $Counter_content__setup = $Counter_content__setup__script;
const $Counter_content__$params = ($scope, $params2) => $Counter_content__$temp($scope, $params2[0]);
const $Counter_content__$temp = ($scope, $temp) => $Counter_content__initial($scope, $temp.initial);
const $if = /*@__PURE__*/ _if("#text/0", /*@__PURE__*/ ((_w0) => `<button> </button>${_w0}`)($Counter_content__template), /*@__PURE__*/ ((_w0) => ` D l/${_w0}&`)($Counter_content__walks), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => $input_show($scope, input.show);
const $valueChange2 = ($scope) => (_new_quantity) => $if_content__quantity($scope, _new_quantity);
const $valueChange = ($scope) => (_new_count) => $Counter_content__count($scope, _new_count);
_resumed["__tests__/template.marko/fn/$valueChange2#1"] = $valueChange2;
_resumed["__tests__/template.marko/fn/$valueChange#0"] = $valueChange;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
