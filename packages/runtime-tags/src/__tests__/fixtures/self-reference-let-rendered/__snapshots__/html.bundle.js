// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let b = input.x;
	let a = {
		v: b,
		self: _resume_scoped(() => a, "a0", $scope0_id)
	};
	_html(`<p>${_text_mark($scope0_id, "a", b)} ${_escape(a.v)}</p><button class=b>b</button>${_el_mark($scope0_id, "c")}<button class=log>log</button>${_el_mark($scope0_id, "d")}`);
	_script($scope0_id, "a1");
	_scope($scope0_id, {
		h: b,
		i: a
	});
}, 1);
