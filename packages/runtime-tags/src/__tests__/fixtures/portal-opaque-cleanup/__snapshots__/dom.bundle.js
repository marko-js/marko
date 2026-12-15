// template.marko
function $portal_cleanup($scope) {
	const el = document.body;
	if ($scope.S1 & 1) _attr_class_names(el, "one two", 0);
	_portal_style_cleanup($scope, 0, el);
}
_script("a0", ($scope) => _portal_cleanup($scope, $portal_cleanup));
function $portal_cleanup2($scope) {
	const el = document.body;
	_portal_class_cleanup($scope, 2, el);
}
_script("a1", ($scope) => _portal_cleanup($scope, $portal_cleanup2));
const $if_content__open = /*@__PURE__*/ _if_closure(2, 0, ($scope) => _portal_commit($scope, () => _portal_class_item($scope, 1, 1, document.body, "one two", $scope._.d)));
const $if_content__setup = ($scope) => {
	$if_content__open._($scope);
	$if_content__style._($scope);
	$if_content__names._($scope);
	_portal_commit($scope, () => {
		_portal_claim(document.body);
		_portal_cleanup($scope, $portal_cleanup);
	});
	_portal_commit($scope, () => {
		_portal_claim(document.body);
		_portal_cleanup($scope, $portal_cleanup2);
	});
};
const $if_content__style = /*@__PURE__*/ _if_closure(2, 0, ($scope) => _portal_commit($scope, () => _portal_style($scope, 0, document.body, $scope._.e)));
const $if_content__names = /*@__PURE__*/ _if_closure(2, 0, ($scope) => _portal_commit($scope, () => _portal_class($scope, 2, document.body, $scope._.f)));
const $if = /*@__PURE__*/ _if(2, 0, 0, $if_content__setup);
const $open = /*@__PURE__*/ _let(3, ($scope) => {
	$if($scope, $scope.d ? 0 : 1);
	$if_content__open($scope);
});
const $style = /*@__PURE__*/ _let(4, $if_content__style);
const $names = /*@__PURE__*/ _let(5, $if_content__names);
const $setup__script = _script("a2", ($scope) => {
	_on($scope.a, "click", function() {
		$open($scope, !$scope.d);
	});
	_on($scope.b, "click", function() {
		$style($scope, "color:blue;--x:1");
		$names($scope, $scope.f === "extra" ? "extra keep" : "keep updated");
	});
});
