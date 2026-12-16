// template.marko
_shells({ a: "a !a0; b bD ;<button>change</button><button>edit</button><p> </p>" });
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	let value = count;
	_html(`<button>change</button>${_el_mark($scope0_id, "a")}<button>edit</button>${_el_mark($scope0_id, "b")}<p>${_text_mark($scope0_id, "c", value)}</p>`);
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", count);
	_scope($scope0_id, {
		d: count,
		e: value
	});
}, 1);
