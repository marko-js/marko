// template.marko
const $template = "<button>remove</button><p><!>, then <!>, <!> in all</p><p> </p><!><!>";
const $walks = " bD%c%c%lD l%c";
const $if_content__items = /*@__PURE__*/ _if_closure("#text/5", 0, ($scope) => _text($scope["#text/0"], JSON.stringify($scope._.items)));
const $if_content__setup = $if_content__items;
const $names = /*@__PURE__*/ _let("names/9", ($scope) => {
	$others($scope, (([, ...others]) => others)($scope.names));
	$shown($scope, (([, ...shown]) => shown)($scope.names));
	$first($scope, $scope.names[0]);
	$third($scope, $scope.names[2]);
});
const $others = /*@__PURE__*/ _const("others", ($scope) => {
	$length3($scope, $scope.others.length);
	$others_($scope, $scope.others[0]);
});
const $length3 = /*@__PURE__*/ _const("$length", ($scope) => _text($scope["#text/3"], $scope.$length));
const $others_ = /*@__PURE__*/ _const("others_0", ($scope) => _text($scope["#text/2"], $scope.others_0));
const $shown = /*@__PURE__*/ _const("shown", ($scope) => $items($scope, (({ length, ...items }) => items)($scope.shown || {})));
const $items = /*@__PURE__*/ _const("items", $if_content__items);
const $first = /*@__PURE__*/ _const("first", ($scope) => _text($scope["#text/1"], $scope.first));
const $third = /*@__PURE__*/ _const("third", ($scope) => _text($scope["#text/4"], $scope.third));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$names($scope, $scope.names.slice(1));
}));
function $setup($scope) {
	$names($scope, [
		"Ann",
		"Bob",
		"Cat"
	]);
	$setup__script($scope);
}
const $if = /*@__PURE__*/ _if("#text/5", "<p> </p>", "D ", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => $input_show($scope, input.show);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
