// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $if_content__setup = ($scope) => $setup$1($scope["#childScope/0"]);
const $if = /*@__PURE__*/ _if("#text/0", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)(" b"), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => $input_show($scope, input.show);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);

// tags/probe.marko
const $template = "<button>probe</button>";
const $walks = " b";
const $doubled = /*@__PURE__*/ _const("doubled");
const $count__OR__doubled__script = _script("__tests__/tags/probe.marko/effect/count+doubled#1", ($scope) => document.body.dataset.count = String($scope.count + 1) + "/" + $scope.doubled);
const $count__OR__doubled = $count__OR__doubled__script;
const $count = /*@__PURE__*/ _fill("__tests__/tags/probe.marko/fill/count#2", /*@__PURE__*/ _fill_let("count/1", ($scope) => {
	$doubled($scope, $scope.count * 2);
	$count__OR__doubled($scope);
}));
const $setup__script = _script("__tests__/tags/probe.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$count($scope, 5);
	$setup__script($scope);
}
var probe_default = /*@__PURE__*/ _template("__tests__/tags/probe.marko", $template, " b", $setup);
