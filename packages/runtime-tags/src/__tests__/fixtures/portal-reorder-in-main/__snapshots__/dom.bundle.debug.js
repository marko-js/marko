// template.marko
const $template = "<html lang=en><head><title>x</title></head><body><main><!><!></main><footer>end</footer></body></html>";
const $walks = "DbE%b%n";
const $await_content2__$params = ($scope, v) => _text($scope["#text/0"], v);
const $portal_content__v = /*@__PURE__*/ _closure_get("v/4", ($scope) => _text($scope["#text/0"], $scope._.v));
const $portal_content__setup = $portal_content__v;
const $await_content__portal = /*@__PURE__*/ _portal("<div class=modal> </div>", "D ", $portal_content__setup);
const $await_content__setup = ($scope) => _portal_commit($scope, () => $await_content__portal($scope, document.body));
const $await_content__v = /*@__PURE__*/ _const("v", ($scope) => _text($scope["#text/0"], $scope.v));
const $await_content__$params = $await_content__v;
const $placeholder_content = _content_resume("__tests__/template.marko_2*content", "<span>loading fast</span>");
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<span> </span>", "D ", $await_content__setup);
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__setup = ($scope) => {
	$await_content($scope);
	$try_content__await_promise($scope, resolveAfter("fast", 1));
};
const $try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
const $await_content2 = /*@__PURE__*/ _await_content("#text/1", "<p class=slow> </p>", "D ");
const $await_promise = /*@__PURE__*/ _await_promise("#text/1", $await_content2__$params);
function $setup($scope) {
	$await_content2($scope);
	$try($scope);
	$await_promise($scope, resolveAfter("slow", 2));
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
