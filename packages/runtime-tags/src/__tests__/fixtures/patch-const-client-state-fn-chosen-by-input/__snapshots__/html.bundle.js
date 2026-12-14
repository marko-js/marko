// template.marko
_shells({ a: "a !a2; b ;<pre></pre><button>inc</button>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_mode = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let n = 0;
	const fn = input.mode === "a" ? _resume_scoped(() => "a0", "a0", $scope0_id) : _resume_scoped(() => "b0", "a1", $scope0_id);
	_html(`<pre></pre>${_el_mark($scope0_id, "a")}<button>inc</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a2");
	_script($scope0_id, "a3");
	!_client_guard($scope0_reason, 0) && _patch_render($scope0_id, "a4", $fg__input_mode && "e");
	_patch_let($scope0_id, "a5", n);
	_scope($scope0_id, {
		e: input.mode,
		f: n,
		h: fn
	}) || $fg__input_mode && _patch_write($scope0_id, "xe", input.mode, !_server_guard($scope0_reason, 0));
}, 1);
