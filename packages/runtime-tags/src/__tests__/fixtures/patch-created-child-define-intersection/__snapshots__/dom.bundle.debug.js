// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&b`)($walks$1);
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
}
const $input_x = ($scope, input_x) => $input_x$1($scope["#childScope/0"], input_x);
const $input_show = ($scope, input_show) => $input_show$1($scope["#childScope/0"], input_show);
const $input = ($scope, input) => {
	$input_x($scope, input.x);
	$input_show($scope, input.show);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

// tags/panel.marko
const $Inner_content__walks = "D l";
const $Inner_content__template = "<i> </i>";
const $template = "<button>+</button><!><!>";
const $walks = " b%c";
const $Inner_content__c__OR__k = /*@__PURE__*/ _or_setup("__tests__/tags/panel.marko/setup/c+k#7", 4, ($scope) => _text($scope["#text/0"], $scope._.c + $scope.k));
const $Inner_content__c = /*@__PURE__*/ _closure_get_setup("__tests__/tags/panel.marko/subscribe/c#2", "c/9", $Inner_content__c__OR__k);
const $Inner_content__setup = $Inner_content__c;
const $Inner_content__k = /*@__PURE__*/ _const("k", $Inner_content__c__OR__k);
const $Inner_content__$params = ($scope, $params2) => $Inner_content__$temp($scope, $params2[0]);
const $Inner_content__$temp = ($scope, $temp) => $Inner_content__k($scope, $temp.k);
const $if_content__c__closure = /*@__PURE__*/ _closure($Inner_content__c);
const $if_content__c = /*@__PURE__*/ _const("c", $if_content__c__closure);
const $if_content__input_x = /*@__PURE__*/ _register("__tests__/tags/panel.marko/setup/input_x#5", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $if_content__c($scope, `${$scope._.input_x}:`)));
const $if_content__setup = ($scope) => {
	$if_content__input_x._($scope);
	$if_content__n._($scope);
	$scope["#childScope/0"]._ = $scope;
	$Inner_content__setup($scope["#childScope/0"]);
};
const $if_content__n = /*@__PURE__*/ _register("__tests__/tags/panel.marko/setup/n#6", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $Inner_content__k($scope["#childScope/0"], $scope._.n)));
const $n = /*@__PURE__*/ _fill("__tests__/tags/panel.marko/fill/n#3", /*@__PURE__*/ _fill_let("n/6", $if_content__n));
const $setup__script = _script("__tests__/tags/panel.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
function $setup($scope) {
	$n($scope, 0);
	$setup__script($scope);
}
const $if = /*@__PURE__*/ _if("#text/1", $Inner_content__template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($Inner_content__walks), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_x($scope, input.x);
};
const $input_x = /*@__PURE__*/ _const("input_x", $if_content__input_x);
var panel_default = /*@__PURE__*/ _template("__tests__/tags/panel.marko", $template, $walks, $setup, $input);
