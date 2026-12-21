// template.marko
const $Label_content__walks = "D l%c";
const $Label_content__template = "<p> </p><!><!>";
const $template = /*@__PURE__*/ ((_w0) => `<pre id=log></pre>${_w0}<button>toggle</button>`)($Label_content__template);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}& b`)($Label_content__walks);
const $if_content__text = /*@__PURE__*/ _register("__tests__/template.marko/setup/text#6", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => _text($scope["#text/0"], $scope._.text)));
const $if_content__setup = $if_content__text;
const $Label_content__if = /*@__PURE__*/ _if("#text/1", "<span> </span>", "D ", $if_content__setup);
const $Label_content__open = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/open#3", "open/3", ($scope) => $Label_content__if($scope, $scope._.open ? 0 : 1));
const $Label_content__setup = $Label_content__open;
const $Label_content__text__script = _script_patch(_filled_id("__tests__/template.marko/effect/text#2 text"), ($scope) => document.getElementById("log").textContent = $scope.text);
const $Label_content__text = /*@__PURE__*/ _const("text", ($scope) => {
	_text($scope["#text/0"], $scope.text);
	$if_content__text($scope);
	$Label_content__text__script($scope);
});
const $Label_content__$params = ($scope, $params2) => $Label_content__$temp($scope, $params2[0]);
const $Label_content__$temp = ($scope, $temp) => $Label_content__text($scope, $temp.text);
const $open__closure = /*@__PURE__*/ _closure($Label_content__open);
const $open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#5", /*@__PURE__*/ _fill_let("open/2", $open__closure));
const $setup__$global_text = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_text#4", ($scope) => $Label_content__text($scope["#childScope/0"], $scope.$global.text), "text");
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$scope["#childScope/0"]._ = $scope;
	$Label_content__setup($scope["#childScope/0"]);
	$open($scope, false);
	$setup__$global_text($scope);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
