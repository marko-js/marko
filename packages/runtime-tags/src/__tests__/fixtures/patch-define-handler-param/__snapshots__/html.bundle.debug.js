// template.marko
const $Card_content__walks = "Db%l b";
const $Card_content__template = "<h1>Product <!></h1><button>Add to cart</button>";
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<p>Cart: <!></p>`)($Card_content__template);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&Db%l`)($Card_content__walks);
const $setup = [[], ["#childScope/0>__tests__/template.marko/effect#1"]];
_shells({ "__tests__/template.marko": `__tests__/template.marko !#childScope/0>__tests__/template.marko/effect#1;${((_w0) => `/${_w0}&Db%l`)($Card_content__walks)};${((_w0) => `${_w0}<p>Cart: <!></p>`)($Card_content__template)}` });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let cart = [];
	const Card = { content: _content("__tests__/template.marko/content#0", ({ id }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(`<h1>Product ${_text_mark($scope1_id, "#text/0", id, _write_guard($scope1_reason, 0) * 2, $scope1_reason, 0)}</h1><button>Add to cart</button>${_el_mark($scope1_id, "#button/1")}`);
		_script($scope1_id, "__tests__/template.marko/effect#1");
		_scope($scope1_id, {
			id,
			_: _scope_with_id($scope0_id)
		}, "__tests__/template.marko", "2:2", { id: "2:16" }) || _filled_guard($scope1_reason, 0) && _patch_write($scope1_id, "PatchMarkedWrite:id", id, !_server_guard($scope1_reason, 0));
	}, $scope0_id) };
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	Card.content({ id: input.id });
	_patch_child_end();
	_html(`<p>Cart: ${_text_mark($scope0_id, "#text/1", cart.join(","), 2)}</p>`);
	_patch_let($scope0_id, "__tests__/template.marko/fill/cart#2", cart);
	_scope($scope0_id, {
		cart,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { cart: "1:6" });
}, 1);
