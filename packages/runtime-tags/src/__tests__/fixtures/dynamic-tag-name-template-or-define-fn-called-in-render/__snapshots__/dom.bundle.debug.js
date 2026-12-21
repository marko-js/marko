// tags/child.marko
const $template$1 = "<button>press</button>";
const $walks$1 = " b";
const $setup__script = _script("__tests__/tags/child.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$scope.getRef();
}));
const $setup$1 = $setup__script;
const $input$1 = ($scope, input) => $getRef$1($scope, input.getRef);
const $getRef$1 = /*@__PURE__*/ _const("getRef");
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template$1, " b", $setup$1, $input$1);

// template.marko
const $template = "<div></div><!><!>";
const $walks = " b%c";
const $Keeper_content__ref = /*@__PURE__*/ _const("ref");
const $Keeper_content__setup__script = _script("__tests__/template.marko/effect#3", ($scope) => _on($scope["#button/0"], "click", function() {
	$scope.ref().textContent = "kept";
}));
const $Keeper_content__setup = $Keeper_content__setup__script;
const $Keeper_content__$params = ($scope, $params2) => $Keeper_content__ref($scope, $params2[0].getRef());
const $Keeper_content = _content_resume("__tests__/template.marko/content#2", "<button>keep</button>", " ", $Keeper_content__setup, $Keeper_content__$params);
const $el_getter = _el_resume("__tests__/template.marko/getter/el#0", "#div/0");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1");
const $input_keep__OR__Keeper = /*@__PURE__*/ _or(6, ($scope) => $dynamicTag($scope, $scope.input_keep ? $scope.Keeper : child_default, ($_) => ({ getRef: $getRef($scope) })));
const $Keeper = /*@__PURE__*/ _const("Keeper", $input_keep__OR__Keeper);
function $setup($scope) {
	$Keeper($scope, { content: $Keeper_content($scope) });
}
const $input_keep = /*@__PURE__*/ _const("input_keep", $input_keep__OR__Keeper);
const $input = ($scope, input) => $input_keep($scope, input.keep);
const $getRef = ($scope) => function() {
	return $el_getter($scope);
};
_resumed["__tests__/template.marko/fn/$getRef#1"] = $getRef;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
