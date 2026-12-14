// template.marko
_shells({ a: "a !a2;D l bD ;<b> </b><button>edit</button><i> </i>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	const label = _resume_scoped(function() {
		return $global$1.label;
	}, "a0", $scope0_id);
	_html(`<b>${_text_mark($scope0_id, "a", label(), 1, 4, 0)}</b><button>edit</button>${_el_mark($scope0_id, "b")}<i>${_text_mark($scope0_id, "c", input.other, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</i>`);
	_fill_global_subscribe("a1", $scope0_id);
	_script($scope0_id, "a2");
	_script($scope0_id, "a3", 1, 1);
	_scope($scope0_id, { g: label }) || _patch_write($scope0_id, "xg", label);
}, 1);
