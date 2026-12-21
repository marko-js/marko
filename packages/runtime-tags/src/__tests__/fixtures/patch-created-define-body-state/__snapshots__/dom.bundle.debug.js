// template.marko
const $Info_content__walks = "D%c%l";
const $Info_content__template = "<p><!>:<!></p>";
const $template = "<!><!><button>+</button>";
const $walks = "b%b b";
const $Info_content__count = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/count#2", "count/8", ($scope) => _text($scope["#text/1"], $scope._.count));
const $Info_content__setup = $Info_content__count;
const $Info_content__id = ($scope, id) => _text($scope["#text/0"], id);
const $Info_content__$params = ($scope, $params2) => $Info_content__$temp($scope, $params2[0]);
const $Info_content__$temp = ($scope, $temp) => $Info_content__id($scope, $temp.id);
const $if_content__input_id = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_id#5", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $Info_content__id($scope["#childScope/0"], $scope._.input_id)));
const $if_content__setup = ($scope) => {
	$if_content__input_id._($scope);
	$scope["#childScope/0"]._ = $scope._;
	$Info_content__setup($scope["#childScope/0"]);
};
const $count__closure = /*@__PURE__*/ _closure($Info_content__count);
const $count = /*@__PURE__*/ _fill("__tests__/template.marko/fill/count#3", /*@__PURE__*/ _fill_let("count/6", $count__closure));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$count($scope, 0);
	$setup__script($scope);
}
const $if = /*@__PURE__*/ _if("#text/0", $Info_content__template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($Info_content__walks), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_id($scope, input.id);
};
const $input_id = /*@__PURE__*/ _const("input_id", $if_content__input_id);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
