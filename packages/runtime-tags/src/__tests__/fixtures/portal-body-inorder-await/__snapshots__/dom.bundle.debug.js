// template.marko
const $template = "<html lang=en><head><title>x</title></head><body><main><!><button id=toggle>Toggle</button></main></body></html>";
const $walks = "DbE%b n";
const $await_content__$params = ($scope, v) => _text($scope["#text/0"], v);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<span class=res> </span>", "D ");
const $portal_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $portal_content__setup = ($scope) => {
	$await_content($scope);
	$portal_content__await_promise($scope, resolveAfter("loaded", 1));
};
const $if_content__portal = /*@__PURE__*/ _portal("<div class=modal><!></div>", "D%", $portal_content__setup);
const $if_content__setup = ($scope) => _portal_commit($scope, () => $if_content__portal($scope, document.body));
const $if = /*@__PURE__*/ _if("#text/0", 0, 0, $if_content__setup);
const $open = /*@__PURE__*/ _let("open/2", ($scope) => $if($scope, $scope.open ? 0 : 1));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/1"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$open($scope, true);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
