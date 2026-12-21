// template.marko
const $template = "<button></button>";
const $walks = " b";
const $setup = ($_) => {};
const $rest__script = _script("__tests__/template.marko/effect/rest#1", ($scope) => _attrs_script($scope, "#button/0"));
const $rest = /*@__PURE__*/ _const("rest", ($scope) => {
	_attrs_content($scope, "#button/0", {
		onClick: $onClick,
		...$scope.rest
	});
	$rest__script($scope);
});
const $input = ($scope, input) => $rest($scope, (({ onClick, ...rest }) => rest)(input));
function $onClick(_, el) {
	el.textContent = "clicked";
}
_resumed["__tests__/template.marko/fn/$onClick#0"] = $onClick;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, " b", 0, $input);
