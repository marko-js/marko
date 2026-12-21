// template.marko
const $template = "<b> </b><button>edit</button><i> </i>";
const $walks = "D l bD l";
const $setup = [[], ["__tests__/template.marko/effect#1"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#1;D l bD ;<b> </b><button>edit</button><i> </i>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	const label = _resume_scoped(function() {
		return $global$1.label;
	}, "__tests__/template.marko/fn/$label#0", $scope0_id);
	_html(`<b>${_text_mark($scope0_id, "#text/0", label(), 1, 4, 0)}</b><button>edit</button>${_el_mark($scope0_id, "#button/1")}<i>${_text_mark($scope0_id, "#text/2", input.other, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</i>`);
	_fill_global_subscribe("__tests__/template.marko/global/$global_label#3", $scope0_id);
	_script($scope0_id, "__tests__/template.marko/effect#1");
	_script($scope0_id, "__tests__/template.marko/effect/label#2", 1, 1);
	_scope($scope0_id, { label }, "__tests__/template.marko", 0, { label: "1:8" }) || _patch_write($scope0_id, "PatchMarkedWrite:label", label);
}, 1);
