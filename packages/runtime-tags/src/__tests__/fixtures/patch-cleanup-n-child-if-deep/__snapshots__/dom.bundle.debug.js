// tags/child.marko
const $template$1 = "<div><!> a</div><span><!> a</span><p><!> a</p>";
const $walks$1 = "D%lD%lD%l";
const $setup$1 = ($_) => {};
const $input_name__OR__input_write__script = _script_patch(_filled_id("__tests__/tags/child.marko/effect/name+write#0 name write"), ($scope) => {
	$signalReset($scope, 0);
	$scope.write(`${$scope.name} mounted`);
	onAbort($scope, 0, () => {
		$scope.write(`${$scope.name} destroyed`);
	});
});
const $input_name__OR__input_write = /*@__PURE__*/ _or_setup("__tests__/tags/child.marko/setup/name+write#1", 7, $input_name__OR__input_write__script);
const $name = /*@__PURE__*/ _const("name", ($scope) => {
	_text($scope["#text/0"], $scope.name);
	_text($scope["#text/1"], $scope.name);
	_text($scope["#text/2"], $scope.name);
	$input_name__OR__input_write($scope);
});
const $write$1 = /*@__PURE__*/ _const("write", $input_name__OR__input_write);
const $input = ($scope, input) => {
	$name($scope, input.name);
	$write$1($scope, input.write);
};
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template$1, $walks$1, 0, $input);

// template.marko
const $template = "<button id=outer>Toggle Outer</button><button id=middle>Toggle Middle</button><button id=inner>Toggle Inner</button><pre></pre><!><!>";
const $walks = " b b b b%c";
const $if_content3__write = /*@__PURE__*/ _closure_get("write/11", ($scope) => $write$1($scope["#childScope/0"], $scope._._._.write), ($scope) => $scope._._._);
const $if_content3__setup = ($scope) => {
	$if_content3__write($scope);
	$name($scope["#childScope/0"], "Inner");
};
const $if_content2__if = /*@__PURE__*/ _if("#text/1", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1), $if_content3__setup);
const $if_content2__showInner = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/showInner#2", "showInner/10", ($scope) => $if_content2__if($scope, $scope._._.showInner ? 0 : 1), ($scope) => $scope._._);
const $if_content2__setup = ($scope) => {
	$if_content2__showInner($scope);
	$if_content2__write($scope);
	$name($scope["#childScope/0"], "Middle");
};
const $if_content2__write = /*@__PURE__*/ _closure_get("write/11", ($scope) => $write$1($scope["#childScope/0"], $scope._._.write), ($scope) => $scope._._);
const $if_content__if = /*@__PURE__*/ _if("#text/1", /*@__PURE__*/ ((_w0) => `<div>${_w0}<!></div>`)($template$1), /*@__PURE__*/ ((_w0) => `D/${_w0}&%l`)($walks$1), $if_content2__setup);
const $if_content__showMiddle = /*@__PURE__*/ _if_closure("#text/4", 0, ($scope) => $if_content__if($scope, $scope._.showMiddle ? 0 : 1));
const $if_content__setup = ($scope) => {
	$if_content__showMiddle._($scope);
	$if_content__write._($scope);
	$name($scope["#childScope/0"], "Outer");
};
const $if_content__write = /*@__PURE__*/ _if_closure("#text/4", 0, ($scope) => $write$1($scope["#childScope/0"], $scope._.write));
const $if = /*@__PURE__*/ _if("#text/4", /*@__PURE__*/ ((_w0) => `<div>${_w0}<!></div>`)($template$1), /*@__PURE__*/ ((_w0) => `D/${_w0}&%l`)($walks$1), $if_content__setup);
const $showOuter = /*@__PURE__*/ _fill("__tests__/template.marko/fill/showOuter#3", /*@__PURE__*/ _fill_let("showOuter/5", ($scope) => $if($scope, $scope.showOuter ? 0 : 1)));
const $showMiddle = /*@__PURE__*/ _fill("__tests__/template.marko/fill/showMiddle#4", /*@__PURE__*/ _fill_let("showMiddle/6", $if_content__showMiddle));
const $showInner__closure = /*@__PURE__*/ _closure($if_content2__showInner);
const $showInner = /*@__PURE__*/ _fill("__tests__/template.marko/fill/showInner#5", /*@__PURE__*/ _fill_let("showInner/7", $showInner__closure));
const $write2 = /*@__PURE__*/ _const("write");
const $setup__script = _script("__tests__/template.marko/effect#1", ($scope) => {
	_on($scope["#button/0"], "click", function() {
		$showOuter($scope, !$scope.showOuter);
	});
	_on($scope["#button/1"], "click", function() {
		$showMiddle($scope, !$scope.showMiddle);
	});
	_on($scope["#button/2"], "click", function() {
		$showInner($scope, !$scope.showInner);
	});
});
function $setup($scope) {
	$showOuter($scope, true);
	$showMiddle($scope, true);
	$showInner($scope, true);
	$write2($scope, $write($scope));
	$setup__script($scope);
}
const $write = ($scope) => function(msg) {
	_debug_el_read($scope["#pre/3"]).innerHTML += "\n" + msg;
};
_resumed["__tests__/template.marko/fn/$write#0"] = $write;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
