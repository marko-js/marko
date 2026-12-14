// template.marko
function $portal_cleanup($scope) {
	const el = document.body;
	const $mask = $scope.S0;
	if ($mask) {
		if ($mask & 1) el.classList.remove("even");
		if ($mask & 2) el.classList.remove("odd");
	}
}
_script("a0", ($scope) => _portal_cleanup($scope, $portal_cleanup));
const $placeholder_content__n = /*@__PURE__*/ _let(3, ($scope) => {
	_portal_commit($scope, () => _portal_class_item($scope, 0, 1, document.body, "even", !($scope.d % 2)));
	_portal_commit($scope, () => _portal_class_item($scope, 0, 2, document.body, "odd", $scope.d % 2));
	_text($scope.b, $scope.d);
});
const $placeholder_content__setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$placeholder_content__n($scope, +$scope.d + 1);
}));
const $placeholder_content__setup = ($scope) => {
	_portal_commit($scope, () => {
		_portal_claim(document.body);
		_portal_cleanup($scope, $portal_cleanup);
	});
	$placeholder_content__n($scope, 0);
	$placeholder_content__setup__script($scope);
};
const $placeholder_content = _content("a2", "<button id=flip> </button>", " D ", $placeholder_content__setup);
