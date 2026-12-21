// template.marko
const $AliasBox_content__walks = "b%b b";
const $AliasBox_content__template = "<!><!><button>flip</button>";
const $template = "<!><!><!>";
const $walks = "b%c";
const $if_content2__out = /*@__PURE__*/ _register("__tests__/template.marko/setup/out#7", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => _text($scope["#text/0"], $scope._.out)));
const $if_content2__setup = $if_content2__out;
const $AliasBox_content__if = /*@__PURE__*/ _if("#text/0", "<b> </b>", "D ", $if_content2__setup);
const $AliasBox_content__on = /*@__PURE__*/ _closure_get("on/9", ($scope) => $AliasBox_content__if($scope, $scope._.on ? 0 : 1));
const $AliasBox_content__setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/1"], "click", function() {
	$AliasBox_content__obj($scope, {
		k: "K",
		v: false
	});
}));
const $AliasBox_content__setup = ($scope) => {
	$AliasBox_content__on($scope);
	$AliasBox_content__setup__script($scope);
};
const $AliasBox_content__out = /*@__PURE__*/ _const("out", $if_content2__out);
const $AliasBox_content__a__OR__m = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/a+m#5", 10, ($scope) => $AliasBox_content__out($scope, $scope.m + $scope.a));
const $AliasBox_content__m = /*@__PURE__*/ _const("m", $AliasBox_content__a__OR__m);
const $AliasBox_content__k__OR__v = ($scope) => $AliasBox_content__m($scope, $scope.v ? $scope.k : "x");
const $AliasBox_content__obj = _let("obj/6", ($scope) => {
	$AliasBox_content__k($scope, $scope.obj.k);
	$AliasBox_content__v($scope, $scope.obj.v);
	$AliasBox_content__k__OR__v($scope);
});
const $AliasBox_content__k = /*@__PURE__*/ _const("k");
const $AliasBox_content__v = /*@__PURE__*/ _const("v");
const $AliasBox_content__o = $AliasBox_content__obj;
const $AliasBox_content__a = /*@__PURE__*/ _const("a", $AliasBox_content__a__OR__m);
const $AliasBox_content__$params = ($scope, $params2) => $AliasBox_content__$temp($scope, $params2[0]);
const $AliasBox_content__$temp = ($scope, $temp) => {
	$AliasBox_content__o($scope, $temp.o);
	$AliasBox_content__a($scope, $temp.a);
};
const $if_content__input_o = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_o#3", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $AliasBox_content__o($scope["#childScope/0"], $scope._.input_o)));
const $if_content__setup = ($scope) => {
	$if_content__input_o._($scope);
	$if_content__input_a._($scope);
	$scope["#childScope/0"]._ = $scope._;
	$AliasBox_content__setup($scope["#childScope/0"]);
};
const $if_content__input_a = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_a#4", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $AliasBox_content__a($scope["#childScope/0"], $scope._.input_a)));
const $on = /*@__PURE__*/ _const("on");
function $setup($scope) {
	$on($scope, true);
}
const $if = /*@__PURE__*/ _if("#text/0", /*@__PURE__*/ ((_w0) => `<!>${_w0}`)($AliasBox_content__template), /*@__PURE__*/ ((_w0) => `b/${_w0}&`)($AliasBox_content__walks), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_o($scope, input.o);
	$input_a($scope, input.a);
};
const $input_o = /*@__PURE__*/ _const("input_o", $if_content__input_o);
const $input_a = /*@__PURE__*/ _const("input_a", $if_content__input_a);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
