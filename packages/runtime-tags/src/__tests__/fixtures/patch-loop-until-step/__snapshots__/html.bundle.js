// template.marko
_shells({ a: "a !a0;D%b ;<main><!><button>+</button></main>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_step = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let count = 4;
	_html("<main>");
	_for_until(count, 0, input.step, (i) => {
		const $scope1_id = _scope_id();
		_html(`<span>${_escape(i)}</span>`);
		_scope($scope1_id, {});
	}, 0, $scope0_id, "a", 1, 1, 0, 0, 1);
	_html(`<button>+</button>${_el_mark($scope0_id, "b")}</main>`);
	_script($scope0_id, "a0");
	!_client_guard($scope0_reason, 0) && _patch_render($scope0_id, "a1", $fg__input_step && "e");
	_patch_let($scope0_id, "a2", count);
	_scope($scope0_id, {
		e: input.step,
		f: count
	}) || $fg__input_step && _patch_write($scope0_id, "xe", input.step, !_server_guard($scope0_reason, 0));
}, 1);
