// template.marko
const $template = "<main><div></div><button> </button></main>";
const $walks = "D b D m";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0;D b D ;<main><div></div><button> </button></main>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_html("<main><div>");
	_attr_content("#div/0", $scope0_id, input.html === "a" ? frag_a_default : frag_b_default, 0, 1, $scope0_reason, 0);
	_html(`</div>${_el_mark($scope0_id, "#div/0", _write_guard($scope0_reason, 0))}<button>${_text_mark($scope0_id, "#text/2", count)}</button>${_el_mark($scope0_id, "#button/1")}</main>`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/count#1", count);
	_scope($scope0_id, { count }, "__tests__/template.marko", 0, { count: "3:6" });
}, 1);
