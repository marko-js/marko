// template.marko
const $template = "<button> </button><!><!>";
const $walks = " D l%c";
const $await_content__second = /*@__PURE__*/ _let("second/4", ($scope) => _text($scope["#text/1"], $scope.second));
const $await_content__setup__script = _script("__tests__/template.marko/effect#3", ($scope) => _on($scope["#button/0"], "click", function() {
	$await_content__second($scope, $scope.second + "!");
}));
const $await_content__setup = $await_content__setup__script;
const $await_content__$params = ($scope, name) => $await_content__second($scope, name);
const $placeholder_content = _content_resume("__tests__/template.marko/content#2", "loading");
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<button> </button>", " D ", $await_content__setup);
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__input_delayed = /*@__PURE__*/ _closure_get("input_delayed/8", ($scope) => $try_content__await_promise($scope, $scope._.input_delayed), 0, "__tests__/template.marko/subscribe/input_delayed#1");
const $try_content__setup = ($scope) => {
	$try_content__input_delayed($scope);
	$await_content($scope);
};
const $first = /*@__PURE__*/ _let("first/7", ($scope) => _text($scope["#text/1"], $scope.first));
const $input_name = $first;
const $try = /*@__PURE__*/ _try("#text/2", "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$first($scope, $scope.first + "?");
}));
function $setup($scope) {
	$try($scope);
	$setup__script($scope);
}
const $input = ($scope, input) => {
	$input_name($scope, input.name);
	$input_delayed($scope, input.delayed);
};
const $input_delayed__closure = /*@__PURE__*/ _closure($try_content__input_delayed);
const $input_delayed = /*@__PURE__*/ _const("input_delayed", $input_delayed__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
