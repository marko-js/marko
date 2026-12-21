// template.marko
_shells({ a: "a !a1; b ;<pre></pre><button>+</button>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_x = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let s = {
		n: 1,
		get: _resume_scoped(() => s.n + input.x, "a0", $scope0_id)
	};
	_html(`<pre></pre>${_el_mark($scope0_id, "a")}<button>+</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a1");
	_script($scope0_id, "a2");
	$fg__input_x && _patch_let($scope0_id, "a3", s);
	_scope($scope0_id, {
		e: input.x,
		f: s,
		g: s?.n,
		h: s?.get
	}) || $fg__input_x && _patch_write($scope0_id, "xe", input.x, !_server_guard($scope0_reason, 0));
}, 1);
