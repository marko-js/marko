// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let b = input.x;
	let a = {
		v: b,
		self: _resume_scoped(() => a, "a0", $scope0_id),
		get me() {
			return a;
		}
	};
	_html(`<p>${_escape(b)}</p><button>log</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a1");
	_scope($scope0_id, { g: a });
}, 1);
