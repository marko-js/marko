// template.marko
const $template = "<form action=/search><input name=q></form><p>Results for: <!></p><!><!>";
const $walks = " D l Db%l%c";
const $await_content__$params = ($scope, r) => _text($scope["#text/0"], r);
const $placeholder_content = _content_resume("__tests__/template.marko_2*content", "<i>loading</i>");
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<ul> </ul>", "D ");
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__input_results = /*@__PURE__*/ _closure_get("input_results/14", ($scope) => $try_content__await_promise($scope, $scope._.input_results), "__tests__/template.marko_1_input_results#0:8/subscribe");
const $try_content__setup = ($scope) => {
	$try_content__input_results($scope);
	$await_content($scope);
};
const $q = /*@__PURE__*/ _fill_draft("__tests__/template.marko_0_q#9/fill", "q/9", ($scope) => _attr_input_value($scope, "#input/1", $scope.q, $valueChange($scope)));
const $input_q = ($scope, input_q) => {
	_text($scope["#text/3"], input_q);
	$q($scope, input_q ?? "");
};
const $pattern2 = _action_resume(_let("$pattern/11", ($scope) => {
	$search($scope, $scope.$pattern[0]);
	$pending($scope, $scope.$pattern[1]);
}), 0, 1, "__tests__/template.marko_0_$pattern#11/action");
const $search__script = _script("__tests__/template.marko_0_search#12", ($scope) => _on($scope["#form/0"], "submit", $scope.search));
const $search = /*@__PURE__*/ _const("search", $search__script);
const $pending = /*@__PURE__*/ _const("pending", ($scope) => _attr_class_item($scope["#p/2"], "pending", $scope.pending));
const $try = /*@__PURE__*/ _try("#text/4", "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => {
	_attr_input_value_script($scope, "#input/1");
	_on($scope["#input/1"], "change", function() {
		_debug_el_read($scope["#form/0"]).requestSubmit();
	});
});
function $setup($scope) {
	$pattern2($scope);
	$try($scope);
	$setup__script($scope);
}
const $input = ($scope, input) => {
	$input_q($scope, input.q);
	$input_results($scope, input.results);
};
const $input_results__closure = /*@__PURE__*/ _closure($try_content__input_results);
const $input_results = /*@__PURE__*/ _const("input_results", $input_results__closure);
const $valueChange = ($scope) => (_new_q) => $q($scope, _new_q);
_resumed["__tests__/template.marko_0/valueChange"] = $valueChange;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
