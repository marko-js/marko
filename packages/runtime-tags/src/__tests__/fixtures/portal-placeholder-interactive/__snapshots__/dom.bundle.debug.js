// template.marko
const $template = "<html lang=en><head><title>x</title></head><body><main><!></main></body></html>";
const $walks = "DbE%n";
function $portal_cleanup($scope) {
	const el = document.body;
	const $mask = $scope["Portal:0"];
	if ($mask) {
		if ($mask & 1) el.classList.remove("even");
		if ($mask & 2) el.classList.remove("odd");
	}
}
_script("__tests__/template.marko_2_#portal_resume#2/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup));
const $await_content__$params = ($scope, v) => _text($scope["#text/0"], v);
const $placeholder_content__n = /*@__PURE__*/ _let("n/3", ($scope) => {
	_portal_commit($scope, () => _portal_class_item($scope, 0, 1, document.body, "even", !($scope.n % 2)));
	_portal_commit($scope, () => _portal_class_item($scope, 0, 2, document.body, "odd", $scope.n % 2));
	_text($scope["#text/1"], $scope.n);
});
const $placeholder_content__setup__script = _script("__tests__/template.marko_2", ($scope) => _on($scope["#button/0"], "click", function() {
	$placeholder_content__n($scope, +$scope.n + 1);
}));
const $placeholder_content__setup = ($scope) => {
	_portal_commit($scope, () => {
		_portal_claim(document.body);
		_portal_cleanup($scope, $portal_cleanup);
	});
	$placeholder_content__n($scope, 0);
	$placeholder_content__setup__script($scope);
};
const $placeholder_content = _content_resume("__tests__/template.marko_2*content", "<button id=flip> </button>", " D ", $placeholder_content__setup);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<span> </span>", "D ");
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__setup = ($scope) => {
	$await_content($scope);
	$try_content__await_promise($scope, resolveAfter("done", 1));
};
const $try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
const $setup = $try;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
