// template.marko
const $Inner_content__walks = "D l";
const $Inner_content__template = "<i> </i>";
const $template = "<button>+</button><!><!>";
const $walks = " b%c";
const $Inner_content__c__OR__k = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/c+k#7", 4, ($scope) => _text($scope["#text/0"], $scope._.c + $scope.k));
const $Inner_content__c = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/c#2", "c/9", $Inner_content__c__OR__k);
const $Inner_content__setup = $Inner_content__c;
const $Inner_content__k = /*@__PURE__*/ _const("k", $Inner_content__c__OR__k);
const $Inner_content__$params = ($scope, $params3) => $Inner_content__$temp($scope, $params3[0]);
const $Inner_content__$temp = ($scope, $temp) => $Inner_content__k($scope, $temp.k);
const $for_content__c__closure = /*@__PURE__*/ _closure($Inner_content__c);
const $for_content__c = /*@__PURE__*/ _const("c", $for_content__c__closure);
const $for_content__input_x = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_x#5", /*@__PURE__*/ _for_closure("#text/1", ($scope) => $for_content__c($scope, `${$scope["#LoopKey"]}${$scope._.input_x}:`), 7));
const $for_content__setup = ($scope) => {
	$for_content__input_x._($scope);
	$for_content__n._($scope);
	$scope["#childScope/0"]._ = $scope;
	$Inner_content__setup($scope["#childScope/0"]);
};
const $for_content__n = /*@__PURE__*/ _register("__tests__/template.marko/setup/n#6", /*@__PURE__*/ _for_closure("#text/1", ($scope) => $Inner_content__k($scope["#childScope/0"], $scope._.n), 8));
const $n = /*@__PURE__*/ _fill("__tests__/template.marko/fill/n#3", /*@__PURE__*/ _fill_let("n/6", $for_content__n));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
function $setup($scope) {
	$n($scope, 0);
	$setup__script($scope);
}
const $for = /*@__PURE__*/ _for_of("#text/1", $Inner_content__template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($Inner_content__walks), $for_content__setup);
const $input_items = ($scope, input_items) => $for($scope, [input_items, "id"]);
const $input = ($scope, input) => {
	$input_items($scope, input.items);
	$input_x($scope, input.x);
};
const $input_x = /*@__PURE__*/ _const("input_x", $for_content__input_x);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
