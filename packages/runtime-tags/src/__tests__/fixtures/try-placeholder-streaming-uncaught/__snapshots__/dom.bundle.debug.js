// template.marko
const $template = "<button>reject</button><!><!>";
const $walks = " b%c";
const $await_content__$params = ($scope, text) => _text($scope["#text/0"], text);
const $placeholder_content = _content_resume("__tests__/template.marko/content#4", "loading");
const $await_content = /*@__PURE__*/ _await_content("#text/0", " ", " ");
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__value = /*@__PURE__*/ _closure_get("value/4", ($scope) => $try_content__await_promise($scope, $scope._.value), 0, "__tests__/template.marko/subscribe/value#2");
const $try_content__setup__script = _script("__tests__/template.marko/effect#1", ($scope) => {
	_on($scope["#button/1"], "click", function() {
		$count($scope._, +$scope._.count + 1);
	});
	console.log("ready");
});
const $try_content__setup = ($scope) => {
	$try_content__value($scope);
	$try_content__count($scope);
	$await_content($scope);
	$try_content__setup__script($scope);
};
const $try_content__count = /*@__PURE__*/ _closure_get("count/5", ($scope) => _text($scope["#text/2"], $scope._.count), 0, "__tests__/template.marko/subscribe/count#3");
const $value__closure = /*@__PURE__*/ _closure($try_content__value);
const $value = /*@__PURE__*/ _let("value/2", $value__closure);
const $count__closure = /*@__PURE__*/ _closure($try_content__count);
const $count = /*@__PURE__*/ _let("count/3", $count__closure);
const $try = /*@__PURE__*/ _try("#text/1", "<!><!><button> </button>", "b%b D ", $try_content__setup, $placeholder_content);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$value($scope, rejectAfter(new Error("client"), 2));
}));
function $setup($scope) {
	$value($scope, resolveAfter("document", 1));
	$count($scope, 0);
	$try($scope);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
