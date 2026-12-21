// template.marko
const $template = "<button class=toggle>toggle</button><button class=bump>bump</button><button class=a>a</button><button class=b>b</button><div class=state><!>:<!></div><div class=log> </div>";
const $walks = " b b b bD%c%lD l";
const $enabled__script = _script("__tests__/template.marko/effect/enabled#1", ($scope) => {
	_on($scope["#button/2"], "click", $scope.enabled && (() => {
		$log($scope, `${$scope.log}a(${$scope.count})`);
	}));
	_attrs_script($scope, "#button/3");
});
const $enabled = /*@__PURE__*/ _let("enabled/7", ($scope) => {
	_attrs_partial($scope, "#button/3", $scope.enabled && { onClick: $onClick($scope) }, { class: 1 });
	_text($scope["#text/4"], $scope.enabled);
	$enabled__script($scope);
});
const $count = /*@__PURE__*/ _let("count/8", ($scope) => _text($scope["#text/5"], $scope.count));
const $log = /*@__PURE__*/ _let("log/9", ($scope) => _text($scope["#text/6"], $scope.log));
const $setup__script = _script("__tests__/template.marko/effect#2", ($scope) => {
	_on($scope["#button/0"], "click", function() {
		$enabled($scope, !$scope.enabled);
	});
	_on($scope["#button/1"], "click", function() {
		$count($scope, +$scope.count + 1);
	});
});
function $setup($scope) {
	$enabled($scope, true);
	$count($scope, 0);
	$log($scope, "");
	$setup__script($scope);
}
const $onClick = ($scope) => function() {
	$log($scope, `${$scope.log}b(${$scope.count})`);
};
_resumed["__tests__/template.marko/fn/$onClick#0"] = $onClick;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
