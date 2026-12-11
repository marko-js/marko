// tags/child.marko
const $template$1 = "";
const $walks$1 = "";
const $setup$1 = ($_) => {};
const $input_onHit__script = _script("__tests__/tags/child.marko_0_input_onHit#2", ($scope) => _portal_on($scope, 0, document.body, "click", function() {
	$scope.input_onHit();
}));
const $input_onHit = /*@__PURE__*/ _const("input_onHit", $input_onHit__script);
const $input = ($scope, input) => $input_onHit($scope, input.onHit);
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", "", "", $setup$1, $input);

// template.marko
const $template = "<!><!><button id=hit>Hit</button><button id=toggle>Toggle</button><output> </output>";
const $walks = "b%c bD l";
const $if_content__hits = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $input_onHit($scope["#childScope/0"], $onHit($scope)));
const $if_content__setup = ($scope) => {
	$if_content__hits._($scope);
	/* @__PURE__ */ $setup$1($scope["#childScope/0"]);
};
const $if = /*@__PURE__*/ _if("#text/0", "", /*@__PURE__*/ ((_w0) => `/${_w0}&`)(""), $if_content__setup);
const $show = /*@__PURE__*/ _let("show/3", ($scope) => $if($scope, $scope.show ? 0 : 1));
const $hits = /*@__PURE__*/ _let("hits/4", ($scope) => {
	_text($scope["#text/2"], $scope.hits);
	$if_content__hits($scope);
});
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/1"], "click", function(e) {
	e.stopPropagation();
	$show($scope, !$scope.show);
}));
function $setup($scope) {
	$show($scope, true);
	$hits($scope, 0);
	$setup__script($scope);
}
const $onHit = ($scope) => function() {
	$hits($scope._, +$scope._.hits + 1);
};
_resumed["__tests__/template.marko_1/onHit"] = $onHit;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
