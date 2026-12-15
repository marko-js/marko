// template.marko
const $template = "<output id=out></output><!><p> </p>";
const $walks = "b%bD l";
const $Show_content__fn__script = _script("__tests__/template.marko_1_fn#3", ($scope) => _debug_el_read($scope["#button/0"]).onclick = $scope.fn);
const $Show_content__fn = /*@__PURE__*/ _const("fn", $Show_content__fn__script);
const $Show_content__$params = ($scope, $params2) => $Show_content__fn($scope, $params2[0].fn);
const $Show_content = _content_resume("__tests__/template.marko_1*content", "<button>call</button>", " ", 0, $Show_content__$params);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_on__OR__Show__OR__inc = /*@__PURE__*/ _or(9, ($scope) => $dynamicTag($scope, $scope.input_on ? $scope.Show : null, ($_) => ({ fn: $scope.inc })), "__tests__/template.marko_0_input_on#4_Show#7_inc#8/setup", 2);
const $inc2 = /*@__PURE__*/ _const("inc", $input_on__OR__Show__OR__inc);
const $count = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_count#6/fill", "count/6", ($scope) => $inc2($scope, $inc($scope)));
const $Show = /*@__PURE__*/ _const("Show", $input_on__OR__Show__OR__inc);
function $setup($scope) {
	$count($scope, 0);
	$Show($scope, { content: $Show_content($scope) });
}
const $input_on = /*@__PURE__*/ _const("input_on", $input_on__OR__Show__OR__inc);
const $input_title = ($scope, input_title) => _text($scope["#text/1"], input_title);
const $input = ($scope, input) => {
	$input_on($scope, input.on);
	$input_title($scope, input.title);
};
const $inc = ($scope) => () => {
	$count($scope, +$scope.count + 1);
	document.getElementById("out").textContent = "v:" + $scope.count;
};
_resumed["__tests__/template.marko_0/inc"] = $inc;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
