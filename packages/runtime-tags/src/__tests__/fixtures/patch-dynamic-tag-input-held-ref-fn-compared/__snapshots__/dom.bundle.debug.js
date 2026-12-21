// template.marko
const $template = "<output id=out></output><!><!>";
const $walks = " b%c";
const $Show_content__fn__OR__title__script = _script_patch(_filled_id("__tests__/template.marko/effect/fn+title#2 fn title"), ($scope) => {
	{
		const el = _debug_el_read($scope["#pre/1"]);
		el.textContent += (el.fn === $scope.fn ? "same" : "new") + $scope.title + ";";
		el.fn = _debug_el_read($scope["#button/0"]).onclick = $scope.fn;
	}
});
const $Show_content__fn__OR__title = /*@__PURE__*/ _or(6, $Show_content__fn__OR__title__script);
const $Show_content__fn = /*@__PURE__*/ _const("fn", $Show_content__fn__OR__title);
const $Show_content__title = /*@__PURE__*/ _const("title", $Show_content__fn__OR__title);
const $Show_content__$params = ($scope, $params2) => {
	$Show_content__fn($scope, $params2[0].fn);
	$Show_content__title($scope, $params2[0].title);
};
const $Show_content = _content_resume("__tests__/template.marko/content#1", "<button class=call>call</button><pre></pre>", " b ", 0, $Show_content__$params);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1");
const $input_on__OR__input_title__OR__Show__OR__f = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_on+input_title+Show+f#3", 8, ($scope) => $dynamicTag($scope, $scope.input_on ? $scope.Show : null, ($_) => ({
	fn: $scope.f,
	title: $scope.input_title
})), 3);
const $Show = /*@__PURE__*/ _const("Show", $input_on__OR__input_title__OR__Show__OR__f);
const $f2 = /*@__PURE__*/ _const("f", $input_on__OR__input_title__OR__Show__OR__f);
function $setup($scope) {
	$Show($scope, { content: $Show_content($scope) });
	$f2($scope, $f($scope));
}
const $input_on = /*@__PURE__*/ _const("input_on", $input_on__OR__input_title__OR__Show__OR__f);
const $input_title = /*@__PURE__*/ _const("input_title", $input_on__OR__input_title__OR__Show__OR__f);
const $input = ($scope, input) => {
	$input_on($scope, input.on);
	$input_title($scope, input.title);
};
const $f = ($scope) => () => {
	_debug_el_read($scope["#output/0"]).textContent = "v";
};
_resumed["__tests__/template.marko/fn/$f#0"] = $f;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
