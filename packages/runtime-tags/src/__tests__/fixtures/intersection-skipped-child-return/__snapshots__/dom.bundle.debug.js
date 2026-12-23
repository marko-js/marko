// tags/child.marko
const $template$4 = "<button>Show</button>";
const $walks$4 = " b";
const $active = /*@__PURE__*/ _const("active", ($scope) => _return($scope, $scope.active + "!"));
const $input_count$1 = ($scope, input_count) => $active($scope, input_count > 0);
const $setup__script$1 = _script("__tests__/tags/child.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	console.log($scope.active);
}));
const $setup$4 = $setup__script$1;
const $input$3 = ($scope, input) => $input_count$1($scope, input.count);
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template$4, " b", /*@__PURE__*/ _debug_return_setup($setup$4), $input$3);

// tags/pair.marko
const $template$3 = "";
const $walks$3 = "";
const $setup$3 = ($_) => {};
const $input_active__OR__input_suffix = /*@__PURE__*/ _or(4, ($scope) => _return($scope, $scope.input_active + $scope.input_suffix));
const $input_active$1 = /*@__PURE__*/ _const("input_active", $input_active__OR__input_suffix);
const $input_suffix$1 = /*@__PURE__*/ _const("input_suffix", $input_active__OR__input_suffix);
const $input$2 = ($scope, input) => {
	$input_active$1($scope, input.active);
	$input_suffix$1($scope, input.suffix);
};
var pair_default = /*@__PURE__*/ _template("__tests__/tags/pair.marko", "", "", 0, /*@__PURE__*/ _debug_return_setup($input$2));

// tags/wrap.marko
const $template$2 = "";
const $walks$2 = /*@__PURE__*/ ((_w0) => `0${_w0}&`)("");
const $value = _var_resume("__tests__/tags/wrap.marko/var/value#0", /*@__PURE__*/ _const("value", ($scope) => _return($scope, $scope.value)));
const $input_active = ($scope, input_active) => $input_active$1($scope["#childScope/0"], input_active);
const $input_suffix = ($scope, input_suffix) => $input_suffix$1($scope["#childScope/0"], input_suffix);
const $input$1 = ($scope, input) => {
	$input_active($scope, input.active);
	$input_suffix($scope, input.suffix);
};
function $setup$2($scope) {
	_var($scope, "#childScope/0", $value);
}
var wrap_default = /*@__PURE__*/ _template("__tests__/tags/wrap.marko", $template$2, $walks$2, /*@__PURE__*/ _debug_return_setup($setup$2), $input$1);

// tags/panel.marko
const $Row_content__walks = " b";
const $Row_content__template = "<button>Test</button>";
const $template$1 = /*@__PURE__*/ ((_w0) => `${_w0}<p> </p>`)($Row_content__template);
const $walks$1 = /*@__PURE__*/ ((_w0) => `0${_w0}&D l`)($Row_content__walks);
const $Row_content__active$1 = /*@__PURE__*/ _const("active", ($scope) => _return($scope, $scope.active + "!"));
const $Row_content__input_count = /*@__PURE__*/ _closure_get("input_count/8", ($scope) => $Row_content__active$1($scope, $scope._.input_count > 0), 0, "__tests__/tags/panel.marko/subscribe/input_count#3");
const $Row_content__setup__script = _script("__tests__/tags/panel.marko/effect#2", ($scope) => _on($scope["#button/0"], "click", function() {
	console.log($scope.active);
}));
const $Row_content__setup = ($scope) => {
	$Row_content__input_count($scope);
	$Row_content__setup__script($scope);
};
const $input_count__OR__r = /*@__PURE__*/ _or(7, ($scope) => _text($scope["#text/2"], $scope.r + $scope.input_count), 1, "#scopeOffset/1");
const $r = _var_resume("__tests__/tags/panel.marko/var/r#0", /*@__PURE__*/ _const("r", $input_count__OR__r));
function $setup$1($scope) {
	$scope["#childScope/0"]._ = $scope;
	$Row_content__setup($scope["#childScope/0"]);
	_var($scope, "#childScope/0", $r);
}
const $input_count__closure = /*@__PURE__*/ _closure($Row_content__input_count);
const $input_count = /*@__PURE__*/ _const("input_count", ($scope) => {
	$input_count__OR__r($scope);
	$input_count__closure($scope);
});
const $input = ($scope, input) => $input_count($scope, input.count);
var panel_default = /*@__PURE__*/ _template("__tests__/tags/panel.marko", $template$1, $walks$1, $setup$1, $input);

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1, _w2, _w3) => `<button>+</button><button>!</button>${_w0}<p> </p>${_w1}<em> </em>${_w2}<!><strong> </strong>${_w3}`)($template$4, "", $template$2, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1, _w2, _w3) => ` b b0${_w0}&D 0${_w1}&lD 0${_w2}&l%0&bD l/${_w3}&`)(" b", "", $walks$2, $walks$1);
const $Row_content__active__OR__suffix = /*@__PURE__*/ _or(4, ($scope) => _return($scope, $scope.active + $scope.suffix));
const $Row_content__active = /*@__PURE__*/ _const("active", $Row_content__active__OR__suffix);
const $Row_content__suffix = /*@__PURE__*/ _const("suffix", $Row_content__active__OR__suffix);
const $Row_content__$params = ($scope, $params2) => $Row_content__$temp($scope, $params2[0]);
const $Row_content__$temp = ($scope, $temp) => {
	$Row_content__active($scope, $temp.active);
	$Row_content__suffix($scope, $temp.suffix);
};
const $if_content__c = /*@__PURE__*/ _if_closure("#text/10", 0, ($scope) => _text($scope["#text/0"], $scope._.c));
const $if_content__setup = $if_content__c;
const $if = /*@__PURE__*/ _if("#text/10", "<i> </i>", "D ", $if_content__setup);
const $count__OR__a = ($scope) => _text($scope["#text/4"], $scope.a + $scope.count);
const $count__OR__b = /*@__PURE__*/ _or(19, ($scope) => _text($scope["#text/7"], $scope.b + $scope.count), 1, "#scopeOffset/6");
const $count__OR__d = /*@__PURE__*/ _or(22, ($scope) => _text($scope["#text/13"], $scope.d + $scope.count), 1, "#scopeOffset/12");
const $count = /*@__PURE__*/ _let("count/15", ($scope) => {
	$input_count$1($scope["#childScope/2"], $scope.count);
	$input_active$1($scope["#childScope/5"], $scope.count > 0);
	$input_active($scope["#childScope/8"], $scope.count > 0);
	$Row_content__active($scope["#childScope/11"], $scope.count > 0);
	$input_count($scope["#childScope/14"], $scope.count);
	$if($scope, $scope.count > 1 ? 0 : 1);
	$count__OR__a($scope);
	$count__OR__b($scope);
	$count__OR__d($scope);
});
const $suffix = /*@__PURE__*/ _let("suffix/16", ($scope) => {
	$input_suffix$1($scope["#childScope/5"], $scope.suffix);
	$input_suffix($scope["#childScope/8"], $scope.suffix);
	$Row_content__suffix($scope["#childScope/11"], $scope.suffix);
});
const $setup__script = _script("__tests__/template.marko/effect#4", ($scope) => {
	_on($scope["#button/0"], "click", function() {
		$count($scope, +$scope.count + 1);
	});
	_on($scope["#button/1"], "click", function() {
		$suffix($scope, $scope.suffix + "!");
	});
});
function $setup($scope) {
	$setup$4($scope["#childScope/2"]);
	$setup$2($scope["#childScope/8"]);
	$setup$1($scope["#childScope/14"]);
	_var($scope, "#childScope/2", $a);
	_var($scope, "#childScope/5", $b);
	_var($scope, "#childScope/8", $c);
	_var($scope, "#childScope/11", $d);
	$count($scope, 1);
	$suffix($scope, "!");
	$setup__script($scope);
}
const $a = _var_resume("__tests__/template.marko/var/a#0", /*@__PURE__*/ _const("a"));
const $b = _var_resume("__tests__/template.marko/var/b#1", /*@__PURE__*/ _const("b", $count__OR__b));
const $c = _var_resume("__tests__/template.marko/var/c#2", /*@__PURE__*/ _const("c", $if_content__c));
const $d = _var_resume("__tests__/template.marko/var/d#3", /*@__PURE__*/ _const("d", $count__OR__d));
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
