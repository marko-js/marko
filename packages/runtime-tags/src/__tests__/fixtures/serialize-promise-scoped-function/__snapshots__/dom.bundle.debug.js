// template.marko
const $template = "<button>inc:<!></button><div id=ref>0</div>";
const $walks = " Db%lb";
const $promise__script = _script("__tests__/template.marko/effect/promise#2", ($scope) => (async () => {
	document.getElementById("ref").textContent = String((await $scope.promise)());
})());
const $promise = /*@__PURE__*/ _const("promise", $promise__script);
const $count = /*@__PURE__*/ _let("count/2", ($scope) => {
	_text($scope["#text/1"], $scope.count);
	$promise($scope, Promise.resolve($getCount($scope)));
});
const $setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/0"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$count($scope, 1);
	$setup__script($scope);
}
const $getCount = ($scope) => () => $scope.count;
_resumed["__tests__/template.marko/fn/$getCount#0"] = $getCount;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
