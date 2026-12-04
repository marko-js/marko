// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let b = input.x;
	let show = true;
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		{
			const $scope1_id = _scope_id();
			let a = {
				v: b,
				self: _resume_scoped(() => a, "a0", $scope1_id)
			};
			_html(`<p>${_escape(b)}</p><button class=log>log</button>${_el_mark($scope1_id, "b")}`);
			_script($scope1_id, "a1");
			_scope($scope1_id, { c: a });
			return 0;
		}
	}, $scope0_id, "b");
	_script($scope0_id, "a2");
	_scope($scope0_id, {
		f: b,
		g: show
	});
}, 1);
