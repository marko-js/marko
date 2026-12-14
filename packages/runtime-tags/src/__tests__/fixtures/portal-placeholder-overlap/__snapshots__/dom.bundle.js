// template.marko
function $portal_cleanup($scope) {
	const el = document.body;
	el.classList.remove("dark");
	const $mask = $scope.S0;
	if ($mask) {
		if ($mask & 1) el.removeAttribute("data-mode");
		if ($mask & 2) el.classList.remove("flipped");
	}
}
_script("a0", ($scope) => _portal_cleanup($scope, $portal_cleanup));
function $portal_cleanup2($scope) {
	const el = document.body;
	el.classList.remove("dark");
	if ($scope.S0 & 1) el.removeAttribute("data-mode");
}
_script("a2", ($scope) => _portal_cleanup($scope, $portal_cleanup2));
const $placeholder_content__n = /*@__PURE__*/ _let(3, ($scope) => {
	_portal_commit($scope, () => _portal_attr($scope, 0, 1, document.body, "data-mode", $scope.d % 2 ? "odd" : "even"));
	_portal_commit($scope, () => _portal_class_item($scope, 0, 2, document.body, "flipped", !!($scope.d % 2)));
	_text($scope.b, $scope.d);
});
const $placeholder_content__setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$placeholder_content__n($scope, +$scope.d + 1);
}));
const $placeholder_content__setup = ($scope) => {
	_portal_commit($scope, () => {
		_portal_claim(document.body);
		_portal_cleanup($scope, $portal_cleanup);
		_attr_class_names(document.body, "dark", 1);
	});
	$placeholder_content__n($scope, 0);
	$placeholder_content__setup__script($scope);
};
const $placeholder_content = _content("a3", "<button id=flip> </button>", " D ", $placeholder_content__setup);
