// template.marko
const $template = "<div><!>:<!></div>";
const $walks = " D%c%l";
const $attrs4__script = _script("__tests__/template.marko/effect/attrs#3", ($scope) => _attrs_script($scope, "#div/0"));
const $attrs4 = /*@__PURE__*/ _const("attrs", ($scope) => {
	_attrs($scope, "#div/0", $scope.attrs);
	$attrs4__script($scope);
});
const $phase__OR__log = /*@__PURE__*/ _or(5, ($scope) => $attrs4($scope, $scope.phase === 0 ? {
	onClick: $attrs($scope),
	onMouseOver: $attrs2($scope)
} : { onClick: $attrs3($scope) }));
const $phase = /*@__PURE__*/ _let("phase/3", ($scope) => {
	_text($scope["#text/1"], $scope.phase);
	$phase__OR__log($scope);
});
const $log = /*@__PURE__*/ _let("log/4", ($scope) => {
	_text($scope["#text/2"], $scope.log);
	$phase__OR__log($scope);
});
function $setup($scope) {
	$phase($scope, 0);
	$log($scope, "");
}
const $attrs3 = ($scope) => function() {
	$phase($scope, 0);
};
const $attrs2 = ($scope) => function() {
	$log($scope, `${$scope.log}M`);
};
const $attrs = ($scope) => function() {
	$phase($scope, 1);
};
_resumed["__tests__/template.marko/fn/$attrs3#2"] = $attrs3;
_resumed["__tests__/template.marko/fn/$attrs2#1"] = $attrs2;
_resumed["__tests__/template.marko/fn/$attrs#0"] = $attrs;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
