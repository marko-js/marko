// child.marko
const $template = "<button> </button><input>";
const $walks = " D l b";
const $count = /*@__PURE__*/ _let("count/3", ($scope) => _text($scope["#text/1"], $scope.count));
const $value = /*@__PURE__*/ _let("value/4", ($scope) => _attr_input_value($scope, "#input/2", $scope.value, $valueChange($scope)));
const $setup__script = _script("__tests__/child.marko/effect#1", ($scope) => {
	_on($scope["#button/0"], "click", function() {
		$count($scope, +$scope.count + 1);
	});
	if (!_debug_el_read($scope["#button/0"]).isConnected) throw new Error("Lazy effect ran before the swap");
	console.log("connected");
	_attr_input_value_script($scope, "#input/2");
});
function $setup($scope) {
	$count($scope, 0);
	$value($scope, "ok");
	$setup__script($scope);
}
const $valueChange = ($scope) => function(next) {
	if (next.length < 5) $value($scope, next);
};
_resumed["__tests__/child.marko/fn/$valueChange#0"] = $valueChange;
var child_default = /*@__PURE__*/ _template("__tests__/child.marko", $template, $walks, $setup);

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
let $load_Child_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:child.marko.setup.mjs"));
const $await_content__$params = ($scope, x) => _text($scope["#text/0"], x);
const $placeholder_content = _content_resume("__tests__/template.marko/content#0", "loading");
const $await_content = /*@__PURE__*/ _await_content("#text/2", "<p> </p>", "D ");
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/2", $await_content__$params);
const $try_content__setup = ($scope) => {
	$load_Child_setup($scope, $scope["#childScope/1"], $scope["#text/0"]);
	$await_content($scope);
	$try_content__await_promise($scope, resolveAfter("done", 1));
};
const $try = /*@__PURE__*/ _try("#text/0", "<!><!><!><!>", "b%/&b%", $try_content__setup, $placeholder_content);
const $setup = $try;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup);

// v:child.marko.setup.js
const _ = [
	$template,
	$walks,
	$setup
];
